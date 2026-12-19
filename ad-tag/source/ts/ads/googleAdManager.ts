import {
  AdPipelineContext,
  ConfigureStep,
  DefineSlotsStep,
  InitStep,
  LOW_PRIORITY,
  mkConfigureStep,
  mkConfigureStepOncePerRequestAdsCycle,
  mkInitStep,
  mkPrepareRequestAdsStep,
  PrepareRequestAdsStep,
  RequestAdsStep
} from './adPipeline';
import { MoliRuntime } from '../types/moliRuntime';
import { SizeConfigService } from './sizeConfigService';
import { googletag } from '../types/googletag';
import { isNotNull } from '../util/arrayUtils';
import { AssetLoadMethod } from '../util/assetLoaderService';
import { tcfapi } from '../types/tcfapi';
import { createTestSlots } from '../util/test-slots';
import { resolveAdUnitPath } from './adUnitPath';
import { findGoogletagSlot } from './findGoogletagSlot';
import { AdSlot, auction, consent, googleAdManager } from '../types/moliConfig';
import {
  formatKey,
  CUSTOM_INTERSTITIAL_FORMAT,
  CUSTOM_ANCHOR_BOTTOM_FORMAT,
  CUSTOM_ANCHOR_TOP_FORMAT
} from './keyValues';

/**
 * A dummy googletag ad slot for the test mode
 * @param domId
 * @param adUnitPath
 */
const testAdSlot = (domId: string, adUnitPath: string): googletag.IAdSlot => ({
  setCollapseEmptyDiv(): void {
    return;
  },
  addService(_service: googletag.IService<any>): void {
    return;
  },

  getSlotElementId(): string {
    return domId;
  },

  getAdUnitPath(): string {
    return adUnitPath;
  },

  setTargeting(_key: string, _value: string | string[]): googletag.IAdSlot {
    return this;
  },

  getTargeting(_key: string): string[] {
    return [];
  },

  getTargetingKeys(): string[] {
    return [];
  },

  getResponseInformation(): null | googletag.IResponseInformation {
    return null;
  },

  setConfig(_config: googletag.GptSlotSettingsConfig) {
    return;
  },
  getConfig(_key): any {
    return;
  }
});

// sets the custom format targeting for an anchor slot's `c` channel. GAM channel formats are
// set separately via the format parameter returned by `defineAnchorSlot`.
const setCustomAnchorFormatTargeting = (
  adSlot: googletag.IAdSlot,
  channel: auction.AnchorChannel | null | undefined,
  customFormat: string
): void => {
  if (channel === 'c') {
    adSlot.setTargeting(formatKey, customFormat);
  }
};

const configureTargeting = (
  window: Window & googletag.IGoogleTagWindow,
  runtimeKeyValues: googleAdManager.KeyValueMap,
  serverSideTargeting: googleAdManager.Targeting | undefined
): void => {
  const staticKeyValues = serverSideTargeting ? serverSideTargeting.keyValues : {};
  const excludes = serverSideTargeting?.adManagerExcludes ?? [];

  const targeting: Record<string, string | string[]> = {};
  [staticKeyValues, runtimeKeyValues].forEach(keyValues => {
    Object.entries(keyValues).forEach(([key, value]) => {
      if (!excludes.includes(key) && value) {
        targeting[key] = value;
      }
    });
  });
  if (Object.keys(targeting).length > 0) {
    window.googletag.setConfig({ targeting });
  }
};

/**
 * This is a temporary workaround until gpt.js understands the tcfapi
 * @see https://support.google.com/admanager/answer/9805023
 */
const useStandardGpt = (
  tcData: tcfapi.responses.TCData,
  consentConfig?: consent.ConsentConfig
): boolean => {
  if (consentConfig?.useLimitedAds === false) {
    return true;
  }
  return (
    !tcData.gdprApplies ||
    (tcData.vendor.consents[755] &&
      tcData.purpose.consents[tcfapi.responses.TCPurpose.STORE_INFORMATION_ON_DEVICE] &&
      [
        tcfapi.responses.TCPurpose.SELECT_BASIC_ADS,
        tcfapi.responses.TCPurpose.MEASURE_AD_PERFORMANCE,
        tcfapi.responses.TCPurpose.APPLY_MARKET_RESEARCH,
        tcfapi.responses.TCPurpose.DEVELOP_IMPROVE_PRODUCTS
      ].every(
        purposeId =>
          tcData.purpose.consents[purposeId] || tcData.purpose.legitimateInterests[purposeId]
      ))
  );
};

export const gptInit = (): InitStep => {
  let result: Promise<void>;
  return mkInitStep('gpt-init', (context: AdPipelineContext) => {
    if (context.env__ === 'test') {
      return Promise.resolve();
    }
    if (!result) {
      result = new Promise<void>(resolve => {
        context.logger__.debug('GAM', 'init googletag stub');
        // These are two separate steps to fix race conditions, when window.googletag is set for unknown reasons,
        // but window.googletag.cmd is not. The thesis is that gpt.js is loading before `cmd` is set, but doesn't provide
        // it by itself.
        context.window__.googletag = context.window__.googletag || ({} as any);
        context.window__.googletag.cmd = context.window__.googletag.cmd || [];
        context.window__.googletag.cmd.push(resolve);

        context.assetLoaderService__
          .loadScript({
            name: 'gpt',
            loadMethod: AssetLoadMethod.TAG,
            assetUrl: useStandardGpt(context.tcData__, context.config__.consent)
              ? 'https://securepubads.g.doubleclick.net/tag/js/gpt.js'
              : 'https://pagead2.googlesyndication.com/tag/js/gpt.js'
          })
          .catch(error => context.logger__.error('failed to load gpt.js', error));
      });
    }
    return result;
  });
};

/**
 * Destroy slots before anything. This step is required for single page applications to ensure a fresh setup.
 *
 * This step is run once per request ads cycle by default. This can be changed by setting the `spa.destroyAllAdSlots` setting
 * to `false`. In this case the slots provided in the slot array are destroyed during the ad pipeline run.
 */
export const gptDestroyAdSlots = (): ConfigureStep => {
  // mimic the mkConfigureStepOncePerRequestAdsCycle behaviour. Depending on the spa.destroyAllAdSlots setting
  // we either destroy all slots once or only the slots provided in the slot array, but with every pipeline run
  let currentRequestAdsCalls = 0;

  return mkConfigureStep('gpt-destroy-ad-slots', (context, slots) => {
    if (context.env__ === 'test') {
      return Promise.resolve();
    }

    const cleanup = context.config__.spa?.cleanup ?? { slots: 'all' };

    const destroySelectedSlots = (slots: googletag.IAdSlot[]): Promise<void> => {
      if (slots.length === 0) {
        context.logger__.debug('GAM', 'no ad slots to destroy');
        return Promise.resolve();
      }
      context.logger__.debug('GAM', `destroy ${slots.length} ad slots`, slots);
      context.window__.googletag.destroySlots(slots);
      return Promise.resolve();
    };
    const isNextRequestAdsCall = currentRequestAdsCalls !== context.requestAdsCalls__;
    currentRequestAdsCalls = context.requestAdsCalls__;

    context.logger__.debug('GAM', `destroy ${cleanup.slots} ad slots`);
    switch (cleanup.slots) {
      case 'all':
        if (isNextRequestAdsCall) {
          context.window__.googletag.destroySlots();
        }
        return Promise.resolve();
      case 'requested':
        // destroy all slots that are in the provided slot array. Match by domId or, as a
        // fallback, by adUnitPath - out-of-page slots (e.g. GAM-served anchor/interstitial
        // slots) never get their GPT element id set to the moli domId, so a domId-only match
        // would leave a stale out-of-page slot from a previous SPA cycle undestroyed.
        const gptSlots = slots
          .map(slot =>
            findGoogletagSlot(
              {
                domId: slot.domId,
                adUnitPath: resolveAdUnitPath(slot.adUnitPath, context.adUnitPathVariables__)
              },
              context.window__.googletag
            )
          )
          .filter(isNotNull);
        return destroySelectedSlots(gptSlots);
      case 'excluded':
        if (isNextRequestAdsCall) {
          // destroy all slots that are not in the provided slot array. Matched by domId only:
          // GAM out-of-page slots (interstitial/anchor served by GAM) never carry the moli domId
          // as their GPT element id, so they're always destroyed and re-defined with the current
          // waterfall channel in the next cycle. Keeping them alive would leave a stale GAM slot
          // (GD-10323) and make the next definition of the same format fail (GD-10485).
          const destroyableSlots = context.window__.googletag
            .pubads()
            .getSlots()
            .filter(slot => !cleanup.slotIds.includes(slot.getSlotElementId()));
          return destroySelectedSlots(destroyableSlots);
        }
        return Promise.resolve();
      default:
        return Promise.resolve();
    }
  });
};

/**
 * Reset the gpt targeting configuration (key-values) and uses the targeting information from
 * the given config to set new key values.
 *
 * This method is required for the single-page-application mode to make sure we don't send
 * stale key-values
 *
 */
export const gptResetTargeting = (): ConfigureStep =>
  mkConfigureStepOncePerRequestAdsCycle(
    'gpt-reset-targeting',
    (context: AdPipelineContext) =>
      new Promise<void>(resolve => {
        if (context.env__ === 'production') {
          context.logger__.debug('GAM', 'reset top level targeting');
          context.window__.googletag.setConfig({ targeting: null });
          configureTargeting(
            context.window__,
            context.runtimeConfig__.keyValues,
            context.config__.targeting
          );
        }

        resolve();
      })
  );

export const gptConfigure = (): ConfigureStep => {
  let result: Promise<void>;
  return mkConfigureStep('gpt-configure', (context: AdPipelineContext, _slots: AdSlot[]) => {
    if (!result) {
      result = new Promise<void>(resolve => {
        const env = context.runtimeConfig__.environment || 'production';
        context.logger__.debug('GAM', 'configure googletag');
        switch (env) {
          case 'production':
            configureTargeting(
              context.window__,
              context.runtimeConfig__.keyValues,
              context.config__.targeting
            );

            context.window__.googletag.pubads().enableAsyncRendering();
            context.window__.googletag.pubads().disableInitialLoad();
            context.window__.googletag.pubads().enableSingleRequest();

            if (context.config__.gpt?.pageSettingsConfig) {
              context.window__.googletag.setConfig(context.config__.gpt.pageSettingsConfig);
            }

            const limitedAds = !useStandardGpt(context.tcData__, context.config__.consent);
            context.logger__.debug('GAM', `use limited ads`, limitedAds);

            context.window__.googletag.pubads().setPrivacySettings({
              limitedAds
              // TODO what about restrict data processing?
            });

            context.window__.googletag.enableServices();
            resolve();
            return;
          case 'test':
            resolve();
            return;
        }
      });
    }
    return result;
  });
};

/**
 * Adds a key-value `deviceLabel` to the targeting if a single device label could be found.
 * A valid device label is `mobile`, `tablet` and `desktop`.
 *
 * The `LabelConfigService` is used to fetch the supported labels.
 */
export const gptLDeviceLabelKeyValue = (): PrepareRequestAdsStep =>
  mkPrepareRequestAdsStep('gpt-device-label-keyValue', LOW_PRIORITY, ctx => {
    if (ctx.env__ === 'test') {
      return Promise.resolve();
    }
    return new Promise<void>(resolve => {
      const deviceLabel = ctx.labelConfigService__.getDeviceLabel();
      ctx.logger__.debug('GAM', 'adding "device_label" key-value with values', deviceLabel);
      ctx.window__.googletag.setConfig({ targeting: { device_label: deviceLabel } });

      resolve();
    });
  });

/**
 * Sets a `consent` key value depending on the user consent
 *
 * - if all purposes are accepted `full`
 * - if any purposes is rejected `none`
 */
export const gptConsentKeyValue = (): PrepareRequestAdsStep =>
  mkPrepareRequestAdsStep('gpt-consent-keyValue', LOW_PRIORITY, ctx => {
    if (ctx.env__ === 'test') {
      return Promise.resolve();
    }
    return new Promise(resolve => {
      const tcData = ctx.tcData__;
      // set consent key value
      const fullConsent =
        !tcData.gdprApplies ||
        [
          tcfapi.responses.TCPurpose.STORE_INFORMATION_ON_DEVICE,
          tcfapi.responses.TCPurpose.SELECT_BASIC_ADS,
          tcfapi.responses.TCPurpose.CREATE_PERSONALISED_ADS_PROFILE,
          tcfapi.responses.TCPurpose.SELECT_PERSONALISED_ADS,
          tcfapi.responses.TCPurpose.CREATE_PERSONALISED_CONTENT_PROFILE,
          tcfapi.responses.TCPurpose.SELECT_PERSONALISED_CONTENT,
          tcfapi.responses.TCPurpose.MEASURE_AD_PERFORMANCE,
          tcfapi.responses.TCPurpose.MEASURE_CONTENT_PERFORMANCE,
          tcfapi.responses.TCPurpose.APPLY_MARKET_RESEARCH,
          tcfapi.responses.TCPurpose.DEVELOP_IMPROVE_PRODUCTS
        ].every(purpose => tcData.purpose.consents[purpose]);
      ctx.window__.googletag.setConfig({ targeting: { consent: fullConsent ? 'full' : 'none' } });
      resolve();
    });
  });

/**
 * The GPT slot settings of an ad slot for this ad request. Keys that the previous ad request of the
 * same GPT slot set from its slot targeting (`gpt.targeting`), but this one doesn't, are cleared.
 *
 * GPT slots are reused by every ad request of a slot and their targeting persists. The configured
 * slot targeting is the same for every ad request, so the keys cleared here are the Refresh
 * Targeting of the previous refresh call (ADR 0017): it lasts exactly one ad request. Keys set on the
 * GPT slot by others (prebid, a9, the format key, a bridge passback) are not touched.
 *
 * @param slotSettings the GPT slot settings of the ad slot for this ad request
 * @param previousKeys the keys the previous ad request of the GPT slot set from its slot targeting
 * @returns the slot settings to apply, or undefined if there is nothing to apply
 */
const slotSettingsForAdRequest = (
  slotSettings: AdSlot['gpt'],
  previousKeys: ReadonlyArray<string>
): googletag.GptSlotSettingsConfig | undefined => {
  const staleKeys = previousKeys.filter(key => !(key in (slotSettings?.targeting ?? {})));
  // `targeting: null` already clears all slot targeting
  if (staleKeys.length === 0 || slotSettings?.targeting === null) {
    return slotSettings;
  }
  const clearedTargeting: Record<string, null> = {};
  staleKeys.forEach(key => (clearedTargeting[key] = null));
  return {
    ...slotSettings,
    targeting: { ...clearedTargeting, ...slotSettings?.targeting }
  };
};

export const gptDefineSlots = (): DefineSlotsStep => {
  // the keys each GPT slot got from the slot targeting of its last ad request
  const slotTargetingKeys = new WeakMap<googletag.IAdSlot, ReadonlyArray<string>>();

  return (context: AdPipelineContext, slots: AdSlot[]) => {
    const slotDefinitions = slots.map(moliSlot => {
      const sizeConfigService = new SizeConfigService(
        moliSlot.sizeConfig,
        context.labelConfigService__.getSupportedLabels(),
        context.window__
      );
      const filterSupportedSizes = sizeConfigService.filterSupportedSizes;

      // filter slots that shouldn't be displayed
      if (!(
        sizeConfigService.filterSlot(moliSlot) && context.labelConfigService__.filterSlot(moliSlot)
      )) {
        return Promise.resolve(null);
      }

      const sizes = filterSupportedSizes(moliSlot.sizes);

      const resolvedAdUnitPath = resolveAdUnitPath(
        moliSlot.adUnitPath,
        context.adUnitPathVariables__
      );

      const createDivIfMissing = (domId: string) => {
        if (!context.window__.document.getElementById(domId)) {
          // if there's no element in the DOM, we create a div element with the given id to
          // ensure a proper prebid auction can be executed
          const slot = context.window__.document.createElement('div');
          slot.id = domId;
          slot.setAttribute('data-h5v-position', moliSlot.position);
          slot.style.setProperty('display', 'none'); // should not be visible
          context.window__.document.body.appendChild(slot);
        }
      };

      // defines an anchor-bottom / anchor-top slot depending on the waterfall's current channel:
      // `gam` -> out-of-page top/bottom anchor, `c` -> in-page slot with prebid demand. The
      // domId's div is expected to already exist as part of the publisher's sticky header/footer
      // markup, unlike the interstitial position, which has no natural place in the page.
      const defineAnchorSlot = (
        channel: auction.AnchorChannel | null | undefined,
        outOfPageFormat: googletag.enums.OutOfPageFormat
      ): [googletag.IAdSlot | null, googletag.enums.OutOfPageFormat | null] => {
        switch (channel) {
          case 'gam':
            return [
              context.window__.googletag.defineOutOfPageSlot(resolvedAdUnitPath, outOfPageFormat),
              outOfPageFormat
            ];
          case 'c':
          default:
            return [
              context.window__.googletag.defineSlot(resolvedAdUnitPath, sizes, moliSlot.domId),
              null
            ];
        }
      };

      // define an ad slot depending on the `position` parameter
      const defineAdSlot = (): [
        googletag.IAdSlot | null,
        googletag.enums.OutOfPageFormat | null
      ] => {
        switch (moliSlot.position) {
          case 'in-page':
            return [
              context.window__.googletag.defineSlot(resolvedAdUnitPath, sizes, moliSlot.domId),
              null
            ];
          case 'interstitial':
            // note that the interstitial position first requests prebid demand and if none, switches
            // to the out-of-page-interstitial position if there are no bids or low quality bids
            createDivIfMissing(moliSlot.domId);

            switch (context.auction__.interstitialChannel()) {
              case 'gam':
                return [
                  context.window__.googletag.defineOutOfPageSlot(
                    resolvedAdUnitPath,
                    context.window__.googletag.enums.OutOfPageFormat.INTERSTITIAL
                  ),
                  context.window__.googletag.enums.OutOfPageFormat.INTERSTITIAL
                ];
              // if the interstitial channel is not gam, we use the in-page position and treat it
              // like a regular ad slot.
              case 'c':
              default:
                return [
                  context.window__.googletag.defineSlot(resolvedAdUnitPath, sizes, moliSlot.domId),
                  null
                ];
            }

          case 'out-of-page':
            // this the custom out-of-page position format provided by google ad manager, which
            // requires a div element to be present in the DOM.
            createDivIfMissing(moliSlot.domId);
            return [
              context.window__.googletag.defineOutOfPageSlot(resolvedAdUnitPath, moliSlot.domId),
              null
            ];
          case 'out-of-page-interstitial':
            const interstitialSlot = context.window__.googletag.defineOutOfPageSlot(
              resolvedAdUnitPath,
              context.window__.googletag.enums.OutOfPageFormat.INTERSTITIAL
            );

            // `contentPause` interstitial trigger was rolled out by Google by default, with no
            // possibility of configuration via AdManager UI.
            // This restores the default behaviour of the `contentPause` trigger being off.
            interstitialSlot?.setConfig({ interstitial: { triggers: { contentPause: false } } });

            return [
              interstitialSlot,
              context.window__.googletag.enums.OutOfPageFormat.INTERSTITIAL
            ];
          case 'out-of-page-bottom-anchor':
            return [
              context.window__.googletag.defineOutOfPageSlot(
                resolvedAdUnitPath,
                context.window__.googletag.enums.OutOfPageFormat.BOTTOM_ANCHOR
              ),
              context.window__.googletag.enums.OutOfPageFormat.BOTTOM_ANCHOR
            ];
          case 'out-of-page-top-anchor':
            return [
              context.window__.googletag.defineOutOfPageSlot(
                resolvedAdUnitPath,
                context.window__.googletag.enums.OutOfPageFormat.TOP_ANCHOR
              ),
              context.window__.googletag.enums.OutOfPageFormat.TOP_ANCHOR
            ];
          case 'anchor-bottom':
            // note that the anchor-bottom position first requests prebid demand and if none,
            // switches to a GAM out-of-page bottom anchor slot on the next request. Unlike the
            // interstitial waterfall, there's no same-cycle fallback: the anchor is a sticky
            // element that persists across the session, so the next request is enough.
            return defineAnchorSlot(
              context.auction__.anchorBottomChannel(moliSlot.domId),
              context.window__.googletag.enums.OutOfPageFormat.BOTTOM_ANCHOR
            );
          case 'anchor-top':
            return defineAnchorSlot(
              context.auction__.anchorTopChannel(),
              context.window__.googletag.enums.OutOfPageFormat.TOP_ANCHOR
            );
        }
      };

      // ensures that an ad slot is only displayed once
      const defineAndDisplayAdSlot = (): googletag.IAdSlot | null => {
        // do not define and display ad slots in test mode to avoid spurious errors when refreshing ad slots
        if (context.env__ === 'test') {
          return null;
        }
        const [adSlot, format] = defineAdSlot();
        if (adSlot) {
          // transport the special GAM formats through the ad slot targeting
          if (format) {
            adSlot.setTargeting(formatKey, format.toString());
          } else if (moliSlot.position === 'interstitial') {
            // For custom interstitials, use the custom format value
            if (context.auction__.interstitialChannel() === 'c') {
              adSlot.setTargeting(formatKey, CUSTOM_INTERSTITIAL_FORMAT);
            }
            // GAM interstitials already have format set above via the format parameter
          } else if (moliSlot.position === 'anchor-bottom') {
            // For custom bottom anchors, use the custom format value. GAM bottom anchors already
            // have format set above via the format parameter.
            setCustomAnchorFormatTargeting(
              adSlot,
              context.auction__.anchorBottomChannel(moliSlot.domId),
              CUSTOM_ANCHOR_BOTTOM_FORMAT
            );
          } else if (moliSlot.position === 'anchor-top') {
            // For custom top anchors, use the custom format value. GAM top anchors already have
            // format set above via the format parameter.
            setCustomAnchorFormatTargeting(
              adSlot,
              context.auction__.anchorTopChannel(),
              CUSTOM_ANCHOR_TOP_FORMAT
            );
          } else {
            adSlot.setConfig({ targeting: { [formatKey]: null } });
          }

          // required method call, but doesn't trigger ad loading as we use the disableInitialLoad
          context.window__.googletag.display(adSlot);
        }
        return adSlot;
      };

      // lookup existing slots and use those if already present. This makes defineSlots idempotent
      // in test mode we only return an empty array as googletag is not defined
      const allSlots =
        context.env__ === 'test' ? [] : context.window__.googletag.pubads().getSlots();
      const existingSlot = allSlots.find(s => s.getSlotElementId() === moliSlot.domId);

      // define and display ad slot if doesn't exist yet
      const adSlot: googletag.IAdSlot | null = existingSlot
        ? existingSlot
        : defineAndDisplayAdSlot();

      switch (context.env__) {
        case 'production':
          if (adSlot) {
            const previousKeys = slotTargetingKeys.get(adSlot) ?? [];
            const slotSettings = slotSettingsForAdRequest(moliSlot.gpt, previousKeys);
            if (slotSettings) {
              adSlot.setConfig(slotSettings);
              slotTargetingKeys.set(adSlot, Object.keys(moliSlot.gpt?.targeting ?? {}));
              context.logger__.debug(
                'GAM',
                `Add slot settings: [AdSlot] ${adSlot.getSlotElementId()}`,
                slotSettings
              );
            }
            adSlot.addService(context.window__.googletag.pubads());
            context.logger__.debug(
              'GAM',
              `Register slot: [DomID] ${moliSlot.domId} [AdUnitPath] ${moliSlot.adUnitPath}`
            );
            return Promise.resolve<MoliRuntime.SlotDefinition>({
              moliSlot,
              adSlot,
              filterSupportedSizes
            });
          } else if (
            moliSlot.position === 'out-of-page-interstitial' ||
            moliSlot.position === 'out-of-page-top-anchor' ||
            moliSlot.position === 'out-of-page-bottom-anchor'
          ) {
            context.logger__.warn('GAM', `${moliSlot.position} is not supported`);
            return Promise.resolve(null);
          } else {
            // GPT refused to define the slot. Drop only this slot instead of rejecting, so a single
            // slot can't prevent the auction for all other slots.
            const error = `Slot: [DomID] ${moliSlot.domId} [AdUnitPath] ${moliSlot.adUnitPath} could not be defined. It may already be defined, e.g. if requestAds() was called multiple times`;
            context.logger__.error('GAM', error);
            return Promise.resolve(null);
          }
        case 'test':
          return Promise.resolve<MoliRuntime.SlotDefinition>({
            moliSlot,
            adSlot: testAdSlot(moliSlot.domId, moliSlot.adUnitPath),
            filterSupportedSizes
          });
        default:
          return Promise.reject(`invalid environment: ${context.runtimeConfig__.environment}`);
      }
    });

    return Promise.all(slotDefinitions).then(slots => slots.filter(isNotNull));
  };
};

/**
 * check demand of interstitial position and remap to google ad manager web interstitial
 * if there are no bids.
 *
 * @param slotsToRefresh the list of slots that are currently in the auction
 * @param context ad pipeline context to access googletag, logger and window
 */
const checkAndSwitchToWebInterstitial = (
  slotsToRefresh: MoliRuntime.SlotDefinition[],
  context: AdPipelineContext
) => {
  // check demand of interstitial position and remap if there are no bids
  const interstitialSlot = slotsToRefresh.find(
    ({ moliSlot }) => moliSlot.position === 'interstitial'
  );

  if (interstitialSlot && context.auction__.interstitialChannel() === 'gam') {
    const targeting = { ...interstitialSlot.adSlot.getConfig('targeting').targeting };
    // if there are no bids, we switch to the out-of-page-interstitial position
    context.window__.googletag.destroySlots([interstitialSlot.adSlot]);

    const gamWebInterstitial = context.window__.googletag.defineOutOfPageSlot(
      resolveAdUnitPath(interstitialSlot.moliSlot.adUnitPath, context.adUnitPathVariables__),
      context.window__.googletag.enums.OutOfPageFormat.INTERSTITIAL
    );
    if (gamWebInterstitial) {
      context.logger__.debug('GAM', 'Display out-of-page-interstitial slot');

      // this little dance is annoying - refresh is done afterwards
      gamWebInterstitial.addService(context.window__.googletag.pubads());
      gamWebInterstitial.setConfig({
        targeting: {
          ...targeting,
          [formatKey]: context.window__.googletag.enums.OutOfPageFormat.INTERSTITIAL.toString()
        }
      });
      context.window__.googletag.display(gamWebInterstitial);

      // early return to swap the interstitial slot
      return [
        ...slotsToRefresh.filter(({ moliSlot }) => moliSlot.position !== 'interstitial'),
        { ...interstitialSlot, adSlot: gamWebInterstitial }
      ];
    } else {
      context.logger__.error('GAM', 'Failed to define out-of-page-interstitial slot');
    }
  }

  return slotsToRefresh;
};

export const gptRequestAds =
  (): RequestAdsStep => (context: AdPipelineContext, slots: MoliRuntime.SlotDefinition[]) =>
    new Promise<void>(resolve => {
      context.logger__.debug('GAM', 'requestAds');
      switch (context.env__) {
        case 'test':
          createTestSlots(context, slots);
          break;
        case 'production':
          const slotsToRefresh = slots.filter(
            ({ adSlot }) => !context.auction__.isSlotThrottled(adSlot)
          );
          if (slotsToRefresh.length === 0) {
            break;
          }
          // check demand of interstitial position and remap if there are no bids
          const updatedSlots = checkAndSwitchToWebInterstitial(slotsToRefresh, context);

          // load ads
          context.window__.googletag.pubads().refresh(updatedSlots.map(({ adSlot }) => adSlot));

          // debug logs
          const debugMessage = updatedSlots
            .map(({ moliSlot }) => `[DomID] ${moliSlot.domId} [AdUnitPath] ${moliSlot.adUnitPath}`)
            .join('\n');
          context.logger__.debug('GAM', `Refresh ${slots.length} slot(s):\n${debugMessage}`);

          break;
      }

      resolve();
    });
