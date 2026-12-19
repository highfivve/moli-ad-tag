import { IAssetLoaderService } from '../util/assetLoaderService';
import { getDefaultLogger, getLogger, ProxyLogger } from '../util/logging';
import { MoliRuntime } from '../types/moliRuntime';
import {
  AdPipeline,
  ConfigureStep,
  IAdPipelineConfiguration,
  InitStep,
  PrepareRequestAdsStep,
  RequestBidsStep
} from './adPipeline';
import {
  gptConfigure,
  gptConsentKeyValue,
  gptDefineSlots,
  gptDestroyAdSlots,
  gptInit,
  gptLDeviceLabelKeyValue,
  gptRequestAds,
  gptResetTargeting
} from './googleAdManager';
import domready from '../util/domready';
import {
  prebidClearAuction,
  prebidConfigure,
  prebidDefineSlots,
  prebidInit,
  prebidPrepareRequestAds,
  prebidRemoveAdUnits,
  prebidRenderAds,
  prebidRequestBids
} from './prebid';
import {
  a9Configure,
  a9Init,
  a9RequestBids,
  a9ClearTargetingStep,
  a9PublisherAudiences
} from './a9';
import { flatten, isNotNull } from '../util/arrayUtils';
import { mkInfiniteSlot } from '../util/mkInfiniteSlot';
import { googletag } from '../types/googletag';
import { prebidjs } from '../types/prebidjs';
import { executeDebugDelay, getDebugDelayFromLocalStorage } from '../util/debugDelay';
import { createGlobalAuctionContext, GlobalAuctionContext } from './globalAuctionContext';
import { AdSlot, behaviour, bucket, Device, Environment, MoliConfig } from '../types/moliConfig';
import { getDeviceLabel, LabelCondition } from 'ad-tag/ads/labelConfigService';
import { EventService } from 'ad-tag/ads/eventService';
import { bridgeInitStep } from 'ad-tag/ads/bridge/bridge';
import { formatKey } from 'ad-tag/ads/keyValues';

/**
 * All relevant information about the global window
 */
type AdServiceWindow = Window &
  MoliRuntime.MoliWindow &
  googletag.IGoogleTagWindow &
  prebidjs.IPrebidjsWindow &
  Pick<typeof globalThis, 'Date' | 'console'>;

const isManualSlot = (slot: AdSlot): slot is AdSlot & { behaviour: behaviour.Manual } => {
  return slot.behaviour.loaded === 'manual';
};

const isInfiniteSlot = (slot: AdSlot): slot is AdSlot & { behaviour: behaviour.Infinite } => {
  return slot.behaviour.loaded === 'infinite';
};

const isBackfillSlot = (slot: AdSlot): slot is AdSlot & { behaviour: behaviour.Backfill } => {
  return slot.behaviour.loaded === 'backfill';
};

const isSlotAvailable =
  (_window: Window) =>
  (slot: AdSlot): boolean => {
    return (
      !!_window.document.getElementById(slot.domId) ||
      // this is a custom position defined by the ad tag library. A temporary div is created
      // if it does not exist to facilitate the prebid auction
      slot.position === 'interstitial' ||
      // gpt.js position for custom out-of-page formats. A DOM element is required, which we create
      // on demand if it is missing
      slot.position === 'out-of-page' ||
      // web interstitials and web anchors don't require a dom element
      slot.position === 'out-of-page-interstitial' ||
      slot.position === 'out-of-page-top-anchor' ||
      slot.position === 'out-of-page-bottom-anchor'
    );
  };

const getBucketName = (bucket: bucket.AdSlotBucket | undefined, device: Device): string => {
  // if no bucket is defined, return the default bucket
  if (!bucket) {
    return 'default';
  }
  // a single bucket for all devices
  if (typeof bucket === 'string') {
    return bucket;
  }
  return bucket[device] || 'default';
};

/**
 * Derive the ad slot for a single refresh call from the config slot. The config slot is never
 * changed.
 *
 * - `sizesOverride` replaces the sizes
 * - the Refresh Targeting is merged into the slot targeting (`gpt.targeting`), the refresh call wins
 *   per key. It lasts for one ad request, see `gptDefineSlots`. The format key is managed by moli
 *   and set only once when the GPT slot is defined, so the call can't override it.
 *
 * @param slot the config slot (or the infinite slot copied from it)
 * @param options the options of the refresh call
 */
const deriveRefreshSlot = (
  slot: AdSlot,
  options: Pick<MoliRuntime.RefreshAdSlotsOptions, 'sizesOverride' | 'targeting'> | undefined
): AdSlot => {
  const withSizes = options?.sizesOverride ? { ...slot, sizes: options.sizesOverride } : slot;
  const targeting = Object.fromEntries(
    Object.entries(options?.targeting ?? {}).filter(([key]) => key !== formatKey)
  );
  if (Object.keys(targeting).length === 0) {
    return withSizes;
  }
  return {
    ...withSizes,
    gpt: { ...withSizes.gpt, targeting: { ...withSizes.gpt?.targeting, ...targeting } }
  };
};

const slotsInBucket = (
  _window: Window,
  config: MoliConfig,
  device: Device,
  bucket: string,
  options?: MoliRuntime.RefreshAdSlotsOptions
): AdSlot[] => {
  const { loaded } = { ...{ loaded: 'manual' }, ...options };
  return (
    config.slots
      .filter(isSlotAvailable(_window))
      .filter(slot => {
        const slotBucket = getBucketName(slot.behaviour.bucket, device);
        return (
          slotBucket === bucket &&
          (slot.behaviour.loaded === loaded || slot.behaviour.loaded === 'infinite')
        );
      })
      // apply the sizesOverride and targeting of the refresh call
      .map(slot => deriveRefreshSlot(slot, options))
  );
};

/**
 * The loading behaviours a refresh call with the given options may load. Infinite slots are always
 * allowed.
 */
const allowedLoadingBehaviours = (
  options: MoliRuntime.RefreshAdSlotsOptions | undefined
): Set<behaviour.ISlotLoading['loaded']> => {
  const loaded = options?.loaded ?? 'manual';
  const allowed = new Set<behaviour.ISlotLoading['loaded']>(['infinite']);
  if (loaded === 'eager') {
    allowed.add('manual');
    allowed.add('eager');
  } else {
    allowed.add(loaded);
  }
  return allowed;
};

/**
 * An ad slot loaded through a queued refresh call, derived from the config slot with the call's
 * per-slot options applied.
 */
type QueuedSlotLoad = {
  readonly slot: AdSlot;
  /** the pipeline-level `delay` option of the call that queued the slot */
  readonly delay?: MoliRuntime.RefreshAdSlotsOptions['delay'];
};

type DelayedSlots = {
  readonly delay: NonNullable<MoliRuntime.RefreshAdSlotsOptions['delay']>;
  readonly slots: AdSlot[];
};

/**
 * `delay` is a pipeline-level option, so queued slots with a `delay` can't share a pipeline run
 * with the other slots. They are grouped by `timeoutMs` and each group runs on its own.
 */
const splitByDelay = (
  loads: ReadonlyArray<QueuedSlotLoad>
): { undelayed: AdSlot[]; delayed: DelayedSlots[] } => {
  const undelayed: AdSlot[] = [];
  const delayed = new Map<number | undefined, DelayedSlots>();
  loads.forEach(({ slot, delay }) => {
    if (!delay) {
      undelayed.push(slot);
      return;
    }
    const group = delayed.get(delay.timeoutMs);
    if (group) {
      group.slots.push(slot);
    } else {
      delayed.set(delay.timeoutMs, { delay, slots: [slot] });
    }
  });
  return { undelayed, delayed: Array.from(delayed.values()) };
};

/**
 * @internal
 */
export class AdService {
  /**
   * Access to a logger
   */
  private readonly logger: ProxyLogger;

  /**
   * increments with every call to requestAds
   */
  private requestAdsCalls: number = 0;

  /**
   * The global auction context of the current ad pipeline. Replaced with the fully
   * configured context in the `initialize` call.
   */
  private globalAuctionContext: GlobalAuctionContext = createGlobalAuctionContext(
    this.window as AdServiceWindow,
    getDefaultLogger(),
    this.eventService
  );

  /**
   * TODO add an API to push steps into the pipeline via the Moli API
   *      this will allow us to configure arbitrary things via modules
   *      in the ad request lifecycle
   */
  private adPipeline: AdPipeline = new AdPipeline(
    {
      init: [() => Promise.reject('AdPipeline not initialized yet')],
      configure: [],
      defineSlots: () => Promise.resolve([]),
      prepareRequestAds: [],
      requestBids: [],
      requestAds: () => Promise.resolve()
    },
    getDefaultLogger(),
    this.window as AdServiceWindow,
    this.globalAuctionContext
  );

  private static getEnvironment(config: MoliRuntime.MoliRuntimeConfig): Environment {
    return config.environment || 'production';
  }

  /**
   *
   * @param assetService
   * @param eventService
   * @param window
   * @param adPipelineConfig only for testing purpose at this point. This configuration will be overridden by
   *        a call to initialize. This should not be the API for extending the pipeline!
   */
  constructor(
    private readonly assetService: IAssetLoaderService,
    private readonly eventService: EventService,
    private readonly window: Window,
    private readonly adPipelineConfig?: IAdPipelineConfiguration
  ) {
    // initialize the logger with a default one
    this.logger = new ProxyLogger(getDefaultLogger());
    if (adPipelineConfig) {
      this.globalAuctionContext = createGlobalAuctionContext(
        window as AdServiceWindow,
        this.logger,
        this.eventService
      );
      this.adPipeline = new AdPipeline(
        adPipelineConfig,
        this.logger,
        window as AdServiceWindow,
        this.globalAuctionContext
      );
    }
  }

  /**
   * Must only be called once.
   *
   * This step configures
   * - logging
   * - services
   * - ad pipeline
   *
   *
   * @param config
   * @param runtimeConfig
   */
  public initialize = (
    config: Readonly<MoliConfig>,
    runtimeConfig: Readonly<MoliRuntime.MoliRuntimeConfig>,
    isLabelConditionMet: (condition: LabelCondition) => boolean = () => false
  ): Promise<Readonly<MoliConfig>> => {
    const env = AdService.getEnvironment(runtimeConfig);
    const adServer = config.adServer || 'gam';
    const isGam = adServer === 'gam';
    const isSinglePageApp = config.spa?.enabled === true;
    // 1. setup all services
    this.logger.setLogger(getLogger(runtimeConfig, this.window));
    this.logger.debug(
      'AdService',
      `Initializing with environment ${env} and ad server ${adServer}`
    );

    // 2. build the AdPipeline
    const init: InitStep[] = isGam ? [gptInit(), bridgeInitStep()] : [];

    const configure: ConfigureStep[] = isGam ? [gptConfigure()] : [];

    if (isGam && isSinglePageApp) {
      configure.push(gptDestroyAdSlots(), gptResetTargeting());
    }

    const prepareRequestAds: PrepareRequestAdsStep[] = [];
    if (isGam) {
      prepareRequestAds.push(gptLDeviceLabelKeyValue(), gptConsentKeyValue());
    }

    const requestBids: RequestBidsStep[] = [];

    // prebid
    if (config.prebid && env === 'production') {
      init.push(prebidInit(this.assetService));

      configure.push(prebidConfigure(config.prebid, config.schain));
      if (isSinglePageApp) {
        configure.push(prebidRemoveAdUnits(config.prebid));
        if (config.prebid.clearAllAuctions) {
          configure.push(prebidClearAuction());
        }
      }
      prepareRequestAds.push(prebidPrepareRequestAds(config.prebid));
      requestBids.push(prebidRequestBids(config.prebid, adServer));
    }

    // amazon a9
    if (config.a9 && config.a9.enabled !== false && env === 'production' && isGam) {
      init.push(a9Init(config.a9, this.assetService));
      configure.push(a9Configure(config.a9, config.schain));
      configure.push(a9PublisherAudiences(config.a9, runtimeConfig.audience));
      prepareRequestAds.push(a9ClearTargetingStep());
      requestBids.push(a9RequestBids(config.a9));
    }

    // create global auction context and add it to the pipeline
    const globalAuctionContext = createGlobalAuctionContext(
      this.window as AdServiceWindow,
      this.logger,
      this.eventService,
      config.globalAuctionContext,
      isLabelConditionMet,
      this.assetService
    );
    this.globalAuctionContext = globalAuctionContext;
    configure.push(globalAuctionContext.configureStep());

    // add module steps to pipeline
    init.push(...runtimeConfig.adPipelineConfig.initSteps);
    configure.push(...runtimeConfig.adPipelineConfig.configureSteps);
    prepareRequestAds.push(...runtimeConfig.adPipelineConfig.prepareRequestAdsSteps);
    requestBids.push(...runtimeConfig.adPipelineConfig.requestBidsSteps);

    // delay ad requests for debugging
    if (env === 'test') {
      const debugDelay = getDebugDelayFromLocalStorage(this.window);
      if (debugDelay) {
        configure.push(() => executeDebugDelay(this.window, debugDelay));
      }
    }

    this.adPipeline = new AdPipeline(
      {
        init,
        configure,
        defineSlots: isGam ? gptDefineSlots() : prebidDefineSlots(),
        prepareRequestAds,
        requestBids,
        requestAds: isGam ? gptRequestAds() : prebidRenderAds()
      },
      this.logger,
      this.window as AdServiceWindow,
      globalAuctionContext
    );

    return new Promise<Readonly<MoliConfig>>(resolve => {
      domready(this.window, () => {
        this.logger.debug('DOM', 'dom ready');
        resolve(config);
      });
    });
  };

  /**
   *
   * @param config
   * @param runtimeConfig contains configuration and APIs call made through the JS API. For instance:
   *        Contains refreshSlots - a list of ad slots that are already manually refreshed via the `moli.refreshAdSlot` API
   *        and can be part of the requestAds cycle
   *        Contains refreshInfiniteSlots - a list of infinite ad slots that are already manually refreshed via the `moli.refreshInfiniteAdSlot` API
   *        and can be part of the requestAds cycle
   */
  public requestAds = async (
    config: Readonly<MoliConfig>,
    runtimeConfig: Readonly<MoliRuntime.MoliRuntimeConfig>
  ): Promise<AdSlot[]> => {
    this.requestAdsCalls = this.requestAdsCalls + 1;
    const { refreshSlots, refreshInfiniteSlots, refreshBuckets } = runtimeConfig;
    const device = getDeviceLabel(
      this.window,
      runtimeConfig,
      config.labelSizeConfig,
      config.targeting
    );

    const queuedLoads = this.resolveQueuedLoadsOfFirstAdRequest(
      refreshSlots,
      refreshBuckets,
      config,
      device
    );
    this.logger.info(
      'AdService',
      `RequestAds[${this.requestAdsCalls}]`,
      refreshSlots,
      refreshBuckets
    );
    this.eventService.emit('beforeRequestAds', { runtimeConfig: runtimeConfig });
    try {
      // Infinite ad slots are derived from the queue, not from the config. Every queued call names
      // exactly one configured slot to copy, but one configured slot can serve any number of queued
      // calls, so this has to be driven by refreshInfiniteSlots to not lose slots.
      const queuedInfiniteSlots = this.resolveInfiniteSlots(refreshInfiniteSlots, config);

      const { undelayed: queuedSlots, delayed } = splitByDelay(
        Array.from(queuedLoads.values()).filter(({ slot }) => isSlotAvailable(this.window)(slot))
      );

      // queued slots with a delay run as their own refresh. They are not awaited, as they wait for
      // `moli.triggerDelay()`. A failing run is already logged by the ad pipeline.
      this.runDelayedSlots(delayed, config, runtimeConfig).forEach(run =>
        run.catch(() => undefined)
      );

      const immediatelyLoadedSlots: AdSlot[] = config.slots
        .map(slot => {
          if (isManualSlot(slot)) {
            // only load the slot immediately if a queued refresh call without delay loads it
            return queuedSlots.find(queuedSlot => queuedSlot.domId === slot.domId) ?? null;
          } else if (isInfiniteSlot(slot)) {
            // a configured infinite slot is only a template and is never requested under its own
            // domId - the slots to load were derived from the queue above
            return null;
          } else if (isBackfillSlot(slot)) {
            // backfill slots must never be eagerly loaded
            return null;
          } else {
            return slot;
          }
        })
        .filter(isNotNull)
        .concat(queuedInfiniteSlots)
        .filter(isSlotAvailable(this.window));

      if (config.buckets?.enabled) {
        // create buckets
        const buckets = new Map<string, AdSlot[]>();
        immediatelyLoadedSlots.forEach(slot => {
          const bucket = getBucketName(slot.behaviour.bucket, device);
          const slots = buckets.get(bucket);
          if (slots) {
            slots.push(slot);
          } else {
            buckets.set(bucket, [slot]);
          }
        });

        const result =
          buckets.size === 0
            ? this.adPipeline.run([], config, runtimeConfig, this.requestAdsCalls).then(() => [])
            : Promise.all(
                Array.from(buckets.entries()).map(([bucketId, bucketSlots]) => {
                  this.logger.debug(
                    'AdPipeline',
                    `running bucket ${bucketId}, slots:`,
                    bucketSlots
                  );
                  return this.adPipeline
                    .run(bucketSlots, config, runtimeConfig, this.requestAdsCalls)
                    .then(() => bucketSlots);
                })
              );
        this.eventService.emit('afterRequestAds', { state: 'finished' });
        return result.then(slots => flatten(slots));
      } else {
        await this.adPipeline.run(
          immediatelyLoadedSlots,
          config,
          runtimeConfig,
          this.requestAdsCalls
        );
        this.eventService.emit('afterRequestAds', { state: 'finished' });
        return immediatelyLoadedSlots;
      }
    } catch (e) {
      this.logger.error('AdPipeline', 'slot filtering failed', e);
      this.eventService.emit('afterRequestAds', { state: 'error' });
      return Promise.reject(e);
    }
  };

  /**
   * Resolve the queued `refreshAdSlot` and `refreshBucket` calls that the first ad request of a page
   * loads.
   *
   * The first ad request only loads manual slots. Queued calls for other slots are dropped, and the
   * options of a queued call for an eager slot are ignored, both with a warning. A `refreshAdSlot`
   * call wins over a `refreshBucket` call for the same slot.
   *
   * @returns the queued slot loads by domId, with the per-slot options applied
   */
  private resolveQueuedLoadsOfFirstAdRequest = (
    refreshSlots: ReadonlyArray<MoliRuntime.IRefreshSlot>,
    refreshBuckets: ReadonlyArray<MoliRuntime.IRefreshBucket>,
    config: MoliConfig,
    device: Device
  ): Map<string, QueuedSlotLoad> => {
    const loads = new Map<string, QueuedSlotLoad>();
    refreshBuckets.forEach(({ bucket, options }) => {
      const slots = slotsInBucket(this.window, config, device, bucket, options);
      const notManualDomIds = slots.filter(slot => !isManualSlot(slot)).map(slot => slot.domId);
      if (options && notManualDomIds.length > 0) {
        this.logger.warn(
          'AdService',
          `options of the queued refreshBucket call for bucket ${bucket} ignored for ${notManualDomIds.join(', ')}: the first ad request only loads manual slots with the options of a queued call`,
          options
        );
      }
      slots
        .filter(isManualSlot)
        .forEach(slot => loads.set(slot.domId, { slot, delay: options?.delay }));
    });
    refreshSlots.forEach(({ domId, options }) => {
      const configSlot = config.slots.find(slot => slot.domId === domId);
      if (!configSlot) {
        this.logger.warn(
          'AdService',
          `queued refreshAdSlot call for ${domId} dropped: no ad slot configured with this domId`
        );
      } else if (configSlot.behaviour.loaded === 'eager') {
        if (options) {
          this.logger.warn(
            'AdService',
            `options of the queued refreshAdSlot call for ${domId} ignored: eager slots are loaded by the first ad request anyway`,
            options
          );
        }
      } else if (!isManualSlot(configSlot)) {
        this.logger.warn(
          'AdService',
          `queued refreshAdSlot call for ${domId} dropped: the first ad request only loads manual slots, but the slot is ${configSlot.behaviour.loaded}`
        );
      } else if (!allowedLoadingBehaviours(options).has(configSlot.behaviour.loaded)) {
        this.logger.warn(
          'AdService',
          `queued refreshAdSlot call for ${domId} dropped: option loaded: '${options?.loaded}' excludes manual slots`
        );
      } else {
        loads.set(domId, { slot: deriveRefreshSlot(configSlot, options), delay: options?.delay });
      }
    });
    return loads;
  };

  /**
   * Start one ad pipeline run per group of delayed slots, with the group's `delay` option.
   */
  private runDelayedSlots = (
    delayed: ReadonlyArray<DelayedSlots>,
    config: MoliConfig,
    runtimeConfig: MoliRuntime.MoliRuntimeConfig
  ): Promise<void>[] =>
    delayed.map(({ delay, slots }) =>
      this.adPipeline.run(slots, config, runtimeConfig, this.requestAdsCalls, {
        options: { delay }
      })
    );

  /**
   * Create the ad slots for the given `refreshInfiniteAdSlot` calls.
   *
   * Infinite ad slots never exist in `config.slots`. Each call names the configured `infinite` slot
   * whose configuration should be copied and the artificial domId of the element to fill, which is
   * everything needed to create the slot here.
   *
   * @param infiniteSlots the queued or requested infinite ad slots
   * @param config the moli config, which must contain the configured `infinite` slots being copied
   * @returns one ad slot per entry, skipping those without a configured `infinite` slot
   */
  private resolveInfiniteSlots = (
    infiniteSlots: ReadonlyArray<MoliRuntime.IRefreshInfiniteSlot>,
    config: MoliConfig
  ): AdSlot[] =>
    infiniteSlots
      .map(({ idOfConfiguredSlot, artificialDomId, options }) => {
        const configuredSlot = config.slots.find(
          slot => slot.domId === idOfConfiguredSlot && isInfiniteSlot(slot)
        );
        if (!configuredSlot) {
          this.logger.error(
            'AdService',
            `no ad slot with an 'infinite' loading behaviour configured for domId ${idOfConfiguredSlot}`
          );
          return null;
        }
        return deriveRefreshSlot(mkInfiniteSlot(configuredSlot, artificialDomId), options);
      })
      .filter(isNotNull);

  /**
   * Refresh infinite ad slots.
   *
   * This is the infinite ad slot counterpart to `refreshAdSlots`. That method resolves the given
   * domIds in `config.slots`, which can never work for infinite ad slots as they are not configured
   * individually - so they are created from their configured slot instead.
   *
   * @param infiniteSlots the infinite ad slots to refresh
   * @param config the moli config, which must contain the configured `infinite` slots being copied
   * @param runtimeConfig
   */
  public refreshInfiniteAdSlots(
    infiniteSlots: ReadonlyArray<MoliRuntime.IRefreshInfiniteSlot>,
    config: MoliConfig,
    runtimeConfig: MoliRuntime.MoliRuntimeConfig
  ): Promise<void> {
    if (infiniteSlots.length === 0) {
      return Promise.resolve();
    }

    const availableSlots = this.resolveInfiniteSlots(infiniteSlots, config).filter(
      isSlotAvailable(this.window)
    );

    this.logger.debug('AdService', 'refresh infinite ad slots', availableSlots);
    return this.adPipeline.run(availableSlots, config, runtimeConfig, this.requestAdsCalls);
  }

  public refreshAdSlots(
    domIds: string[],
    config: MoliConfig,
    runtimeConfig: MoliRuntime.MoliRuntimeConfig,
    options?: MoliRuntime.RefreshAdSlotsOptions
  ): Promise<void> {
    if (domIds.length === 0) {
      return Promise.resolve();
    }

    const availableSlots = this.resolveRefreshSlots(domIds, config, options);

    this.logger.debug('AdService', 'refresh ad slots', availableSlots);
    return this.adPipeline.run(availableSlots, config, runtimeConfig, this.requestAdsCalls, {
      options
    });
  }

  /**
   * Refresh the `refreshAdSlot` calls that were queued while ads were requested.
   *
   * Each call keeps its own options. Calls with a `delay` run as their own refresh, grouped by
   * `timeoutMs`; all other calls share one ad pipeline run.
   *
   * @param refreshSlots the queued refreshAdSlot calls
   * @param config
   * @param runtimeConfig
   */
  public refreshQueuedAdSlots(
    refreshSlots: ReadonlyArray<MoliRuntime.IRefreshSlot>,
    config: MoliConfig,
    runtimeConfig: MoliRuntime.MoliRuntimeConfig
  ): Promise<void> {
    if (refreshSlots.length === 0) {
      return Promise.resolve();
    }

    const loads = refreshSlots.flatMap(({ domId, options }) =>
      this.resolveRefreshSlots([domId], config, options).map(slot => ({
        slot,
        delay: options?.delay
      }))
    );
    const { undelayed, delayed } = splitByDelay(loads);

    this.logger.debug('AdService', 'refresh queued ad slots', loads);
    const runs = this.runDelayedSlots(delayed, config, runtimeConfig);
    if (undelayed.length > 0 || delayed.length === 0) {
      runs.push(this.adPipeline.run(undelayed, config, runtimeConfig, this.requestAdsCalls));
    }
    return Promise.all(runs).then(() => undefined);
  }

  /**
   * Resolve the configured ad slots a refresh call for the given domIds loads. `sizesOverride` and
   * `targeting` are applied to a copy of the config slot.
   */
  private resolveRefreshSlots = (
    domIds: ReadonlyArray<string>,
    config: MoliConfig,
    options?: MoliRuntime.RefreshAdSlotsOptions
  ): AdSlot[] => {
    const allowed = allowedLoadingBehaviours(options);

    const availableSlots = config.slots
      .filter(
        slot => domIds.some(domId => domId === slot.domId) && allowed.has(slot.behaviour.loaded)
      )
      .filter(isSlotAvailable(this.window))
      // apply the sizesOverride and targeting of the refresh call
      .map(slot => deriveRefreshSlot(slot, options));

    if (domIds.length !== availableSlots.length) {
      const slotsInConfigOnly = availableSlots.filter(slot =>
        domIds.every(domId => domId !== slot.domId)
      );
      const slotsOnPageDomOnly = domIds.filter(domId =>
        availableSlots.every(slot => slot.domId !== domId)
      );

      if (slotsInConfigOnly.length) {
        this.logger.warn(
          'AdService',
          'The following slots do not exist on the page DOM.',
          slotsInConfigOnly
        );
      }
      if (slotsOnPageDomOnly.length) {
        this.logger.warn(
          'AdService',
          'The following slots are not configured in the ad-tag config.',
          slotsInConfigOnly
        );
      }
    }
    return availableSlots;
  };

  public refreshBucket(
    bucket: string,
    config: MoliConfig,
    runtimeConfig: MoliRuntime.MoliRuntimeConfig,
    options?: MoliRuntime.RefreshAdSlotsOptions
  ): Promise<void> {
    if (!config.buckets?.enabled) {
      return Promise.resolve();
    }
    const device = getDeviceLabel(
      this.window,
      runtimeConfig,
      config.labelSizeConfig,
      config.targeting
    );
    const availableSlotsInBucket = slotsInBucket(this.window, config, device, bucket, options);

    if (availableSlotsInBucket.length === 0) {
      this.logger.warn('AdService', 'No slots found in bucket', bucket);
      return Promise.resolve();
    }

    this.logger.debug('AdService', 'refresh ad buckets', availableSlotsInBucket, config.targeting);
    return this.adPipeline.run(
      availableSlotsInBucket,
      config,
      runtimeConfig,
      this.requestAdsCalls,
      { bucketName: bucket, options: options }
    );
  }

  /**
   * Run the rewarded ad waterfall configured through `globalAuctionContext.rewardedAd`.
   * Resolves with `{ state: 'empty' }` if the feature is not configured.
   *
   * Every business outcome resolves. The promise only rejects on unexpected technical
   * exceptions.
   */
  public rewardedAd = (): Promise<MoliRuntime.RewardedAdResult> => {
    return this.globalAuctionContext.rewardedAd();
  };

  /**
   * Returns the underlying ad pipeline.
   */
  public getAdPipeline = (): AdPipeline => {
    return this.adPipeline;
  };

  public setLogger = (logger: MoliRuntime.MoliLogger): void => {
    this.logger.setLogger(logger);
  };
}
