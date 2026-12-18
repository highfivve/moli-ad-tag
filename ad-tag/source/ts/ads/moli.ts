import { MoliRuntime } from '../types/moliRuntime';
import { AssetLoadMethod, createAssetLoaderService } from '../util/assetLoaderService';
import { getLogger } from '../util/logging';
import { IModule } from '../types/module';
import { AdService } from './adService';
import { createEventService } from './eventService';
import {
  getAbTestValues,
  getActiveEnvironmentOverride,
  setEnvironmentOverrideInStorage
} from '../util/environmentOverride';
import { packageJson } from '../gen/packageJson';
import * as adUnitPath from './adUnitPath';
import { extractTopPrivateDomainFromHostname } from '../util/extractTopPrivateDomainFromHostname';
import { detectGeoFromBrowser } from '../util/detectGeoFromTimezone';
import { createLabelConfigService } from './labelConfigService';
import { resolveOverridableConfig } from './configOverrides';
import { allowRefreshAdSlot, allowRequestAds } from './spa';
import {
  AdUnitPathVariables,
  googleAdManager,
  modules,
  MoliConfig,
  Overridable,
  ResolveAdUnitPathOptions
} from '../types/moliConfig';
import { mergeDeep } from 'ad-tag/util/objectUtils';
import { QueryParameters } from 'ad-tag/util/queryParameters';
import { BrowserStorageKeys } from 'ad-tag/util/browserStorageKeys';

export const createMoliTag = (window: Window): MoliRuntime.MoliTag => {
  // Creating the actual tag requires exactly one AdService instance
  const assetLoaderService = createAssetLoaderService(window);
  const eventService = createEventService();
  const adService = new AdService(assetLoaderService, eventService, window);
  const moliWindow = window as MoliRuntime.MoliWindow;

  /**
   * Initial state is configurable
   */
  let state: MoliRuntime.state.IStateMachine = {
    state: 'configurable',
    initialize: false,
    runtimeConfig: newEmptyRuntimeConfig(),
    modules: []
  } as MoliRuntime.state.IConfigurable;

  /**
   * @deprecated use `setConfig({ targeting: { [key]: value } })` instead
   */
  function setTargeting(key: string, value: string | string[]): void {
    setConfig({ targeting: { [key]: value } });
  }

  /**
   * @deprecated use `setConfig({ labels: [label] })` instead
   */
  function addLabel(label: string): void {
    setConfig({ labels: [label] });
  }

  /**
   * @deprecated use `setConfig({ adUnitPathVariables: variables })` instead
   */
  function setAdUnitPathVariables(variables: AdUnitPathVariables): void {
    setConfig({ adUnitPathVariables: variables });
  }

  function getAdUnitPathVariables(): adUnitPath.AdUnitPathVariables | undefined {
    const domain = extractTopPrivateDomainFromHostname(window.location.hostname) || 'unknown';
    switch (state.state) {
      case 'configurable':
        return { ...state.runtimeConfig.adUnitPathVariables, domain: domain, device: 'unknown' };
      case 'configured':
      case 'requestAds':
      case 'spa-requestAds':
      case 'spa-finished':
      case 'finished':
      case 'error':
        // temporary label service to resolve the device label
        const labelService = createLabelConfigService(
          state.config.labelSizeConfig || [],
          [],
          window
        );
        return {
          ...getPageTargeting().adUnitPathVariables,
          domain: state.config.domain || domain,
          device: labelService.getDeviceLabel()
        };
    }
  }

  function resolveAdUnitPath(adUnitPathParam: string, options?: ResolveAdUnitPathOptions): string {
    const opts = options || {};
    const removeNetworkChildId: boolean = opts.removeNetworkChildId || false;
    const resolvedPath = adUnitPath.resolveAdUnitPath(adUnitPathParam, getAdUnitPathVariables());
    return removeNetworkChildId ? adUnitPath.removeChildId(resolvedPath) : resolvedPath;
  }

  function setLogger(logger: MoliRuntime.MoliLogger): void {
    switch (state.state) {
      case 'configurable':
      case 'configured': {
        state.runtimeConfig.logger = logger;
        break;
      }
      default: {
        logger.error('Setting a custom logger is not allowed after configuration');
        break;
      }
    }
  }

  function beforeRequestAds(callback: (config: MoliConfig) => void): void {
    switch (state.state) {
      case 'configurable':
      case 'configured': {
        state.runtimeConfig.hooks.beforeRequestAds.push(callback);
        break;
      }
      default: {
        getLogger(state.runtimeConfig, window).error(
          'MoliGlobal',
          'Trying to add a hook beforeRequestAds. Already configured.',
          state.config
        );
        break;
      }
    }
  }

  function afterRequestAds(
    callback: (state: MoliRuntime.state.AfterRequestAdsStates) => void
  ): void {
    switch (state.state) {
      case 'configurable':
      case 'configured': {
        state.runtimeConfig.hooks.afterRequestAds.push(callback);
        break;
      }
      default: {
        getLogger(state.runtimeConfig, window).error(
          'MoliGlobal',
          'Trying to add a hook afterRequestAds. Already configured.',
          state.config
        );
        break;
      }
    }
  }

  function getConfig(): MoliConfig | null {
    switch (state.state) {
      case 'configurable': {
        return null;
      }
      case 'configured': {
        return state.config;
      }
      case 'requestAds': {
        return state.config;
      }
      case 'spa-requestAds':
      case 'spa-finished': {
        return state.config;
      }
      case 'finished': {
        return state.config;
      }
      case 'error': {
        return state.config;
      }
    }
  }

  function getRuntimeConfig(): MoliRuntime.MoliRuntimeConfig {
    return state.runtimeConfig;
  }

  function getPageTargeting(): Readonly<googleAdManager.Targeting> {
    return {
      keyValues: { ...state.config?.targeting?.keyValues, ...state.runtimeConfig.keyValues },
      // deep merged into a fresh object that shares nothing with either half, so a caller may
      // mutate what it gets back without reaching into the config. Arrays are concatenated and
      // the runtime half wins on scalars - see `MoliRuntimeConfigOverrides.ortb2`.
      ortb2: mergeDeep({}, state.config?.targeting?.ortb2 ?? {}, state.runtimeConfig.ortb2),
      labels: [...(state.config?.targeting?.labels ?? []), ...state.runtimeConfig.labels],
      adUnitPathVariables: {
        ...state.config?.targeting?.adUnitPathVariables,
        ...state.runtimeConfig.adUnitPathVariables
      }
    };
  }

  function registerModule(module: IModule): void {
    switch (state.state) {
      case 'configurable':
      case 'configured': {
        state.modules.push(module);
        return;
      }
      default: {
        getLogger(state.runtimeConfig, window).error(
          'Registering a module is only allowed within the ad tag before the ad tag is configured'
        );
      }
    }
  }

  function configure(config: MoliConfig): Promise<MoliRuntime.state.IStateMachine | null> {
    switch (state.state) {
      case 'configurable': {
        const shouldInitialize = state.initialize;
        const envOverride = getActiveEnvironmentOverride(window);

        // if an override is available, update the environment in the runtime config
        if (envOverride) {
          state.runtimeConfig.environment = envOverride.value;
        }

        // If the query params contain an environment override, save it in the session storage,
        // so that the override remains even if the query param is gone. This is helpful on SPAs or
        // if the site filters out query params.
        if (envOverride?.source === 'queryParam') {
          setEnvironmentOverrideInStorage(envOverride.value, window.sessionStorage);
        }

        state = {
          state: 'configured',
          config: config,
          runtimeConfig: state.runtimeConfig,
          modules: state.modules
        };

        if (shouldInitialize || config.requestAds === true) {
          return requestAds();
        }
        return Promise.resolve(state);
      }
      case 'configured': {
        getLogger(state.runtimeConfig, window).error(
          'MoliGlobal',
          'Trying to configure moli tag twice. Already configured.',
          state.config
        );
        return Promise.resolve(state);
      }
      case 'requestAds': {
        getLogger(state.runtimeConfig, window).error(
          'MoliGlobal',
          'Trying to configure moli tag twice. Already requesting ads.'
        );
        return Promise.resolve(state);
      }
      case 'finished': {
        getLogger(state.runtimeConfig, window).error(
          'MoliGlobal',
          'Trying to configure moli tag twice. Already finished.'
        );
        return Promise.resolve(state);
      }
      case 'error': {
        getLogger(state.runtimeConfig, window).error(
          'MoliGlobal',
          'Trying to configure moli tag twice. Already finished, but with an error.',
          state.error
        );
        return Promise.resolve(state);
      }
    }
    return Promise.resolve(null);
  }

  function requestAds(): Promise<
    | MoliRuntime.state.IConfigurable
    | MoliRuntime.state.ISinglePageApp
    | MoliRuntime.state.IFinished
    | MoliRuntime.state.IError
  > {
    switch (state.state) {
      case 'configurable': {
        state.initialize = true;
        return Promise.resolve(state);
      }
      case 'configured': {
        setABtestTargeting();
        addDomainLabel(state.config.domain);
        addGeoLabels(state.config.targeting?.geo);

        const modules = state.modules;
        getLogger(state.runtimeConfig, window).debug(
          'MoliGlobal',
          'configure modules',
          state.config.modules ?? {}
        );

        const labelService = createLabelConfigService(
          state.config?.labelSizeConfig || [],
          state.runtimeConfig.labels,
          window
        );

        modules
          .map(module => {
            const moduleName = module.name;
            const configKey = module.configKey;
            // configKey is `keyof ModulesConfig`, so the lookup yields the union of all module
            // config value types. The resolution logic below is config-shape agnostic, so we widen
            // to `Overridable<any>` (previously the lookup was keyed off `module.name: string`,
            // which implicitly produced `any`).
            const base: Overridable<modules.IModuleConfig> | undefined =
              state.config?.modules?.[configKey];

            // module has no configuration at all - nothing to configure
            if (!base) {
              return null;
            }

            // resolve label-conditioned config overrides (first match wins, full replace).
            // runs once at configure time; SPA navigations do not re-resolve.
            const {
              config: effectiveConfig,
              matchedOverrideIndex,
              matchedCondition
            } = resolveOverridableConfig(base, labelService.isLabelConditionMet);

            if (matchedOverrideIndex >= 0) {
              getLogger(state.runtimeConfig, window).debug(
                'MoliGlobal',
                `module ${moduleName}: applying config override #${matchedOverrideIndex}`,
                matchedCondition
              );
            }

            // activation gate evaluated on the resolved config
            if (
              effectiveConfig.labelCondition &&
              !labelService.isLabelConditionMet(effectiveConfig.labelCondition)
            ) {
              getLogger(state.runtimeConfig, window).debug(
                'MoliGlobal',
                `skipping configuration of ${module.moduleType} module ${moduleName} due to label condition not met.`
              );
              return null;
            }

            // pass the resolved modules config (with `overrides` stripped from this entry) to the module
            const resolvedModulesConfig: modules.ModulesConfig = {
              ...state.config?.modules,
              [configKey]: effectiveConfig
            };

            return { module, resolvedModulesConfig, effectiveConfig };
          })
          .filter(
            (
              entry
            ): entry is {
              module: IModule;
              resolvedModulesConfig: modules.ModulesConfig;
              effectiveConfig: modules.IModuleConfig;
            } => entry !== null
          )
          .forEach(({ module, resolvedModulesConfig, effectiveConfig }) => {
            try {
              module.configure__(resolvedModulesConfig);
              getLogger(state.runtimeConfig, window).debug(
                'MoliGlobal',
                `configure ${module.moduleType} module ${module.name}`,
                `module is ${effectiveConfig.enabled ? 'enabled' : 'disabled'}`,
                module.config__()
              );
              state.runtimeConfig.adPipelineConfig.initSteps.push(...module.initSteps__());
              state.runtimeConfig.adPipelineConfig.configureSteps.push(
                ...module.configureSteps__()
              );
              state.runtimeConfig.adPipelineConfig.prepareRequestAdsSteps.push(
                ...module.prepareRequestAdsSteps__()
              );
              if (module.requestBidsSteps__) {
                state.runtimeConfig.adPipelineConfig.requestBidsSteps.push(
                  ...module.requestBidsSteps__()
                );
              }
              if (module.prebidBidsBackHandler__) {
                state.runtimeConfig.adPipelineConfig.prebidBidsBackHandler.push(
                  ...module.prebidBidsBackHandler__()
                );
              }
            } catch (e) {
              getLogger(state.runtimeConfig, window).error(
                'MoliGlobal',
                `failed to configure ${module.moduleType} module ${module.name}`,
                e
              );
            }
          });

        const config = state.config;

        const log = getLogger(state.runtimeConfig, window);

        // call the configured hooks
        if (state.runtimeConfig.hooks && state.runtimeConfig.hooks.beforeRequestAds) {
          state.runtimeConfig.hooks.beforeRequestAds.forEach(hook => {
            try {
              hook(config, state.runtimeConfig);
            } catch (e) {
              log.error('MoliGlobal', 'beforeRequestAds hook failed', e);
            }
          });
        }

        const afterRequestAds = state.runtimeConfig.hooks.afterRequestAds;
        const isSinglePageApp = config.spa?.enabled === true;
        // handle single page application case
        if (isSinglePageApp) {
          const requestAdsRuntimeConfig = state.runtimeConfig;
          // initialize first and then make the initial requestAds() call
          const initialized = adService.initialize(
            config,
            requestAdsRuntimeConfig,
            labelService.isLabelConditionMet
          );
          // reset the refreshed slots array as they are being batched until requestAds() is finished
          const cycleRuntimeConfig = Object.freeze(
            newEmptyRuntimeConfig(state.runtimeConfig, { keepTargeting: true })
          );
          state = {
            state: 'spa-requestAds',
            config: config,
            initialized,
            // modules are initialized in the configure() call
            modules: state.modules,
            // store current state for all subsequent refreshAd calls in this requestAds cycle
            href: window.location.href,
            runtimeConfig: cycleRuntimeConfig,
            // initialize targeting values for next refreshAds call
            nextRuntimeConfig: newEmptyRuntimeConfig(state.runtimeConfig)
          };

          return initialized
            .then(() => adService.requestAds(config, requestAdsRuntimeConfig))
            .then(() => {
              // check if we are still on the same page and in the spa-requestAds state of this cycle
              // if not the user has already navigated to another page, and we discard everything here.
              // Calls made after the navigation are queued in the nextRuntimeConfig.
              const validateLocation = config.spa?.validateLocation ?? 'href';
              if (
                state.state === 'spa-requestAds' &&
                // a following requestAds() call has taken over and refreshes the calls queued in its own cycle
                state.runtimeConfig === cycleRuntimeConfig &&
                allowRefreshAdSlot(validateLocation, state.href, window.location)
              ) {
                const { runtimeConfig, config } = state;
                // refreshInfiniteAdSlot calls that arrived during this cycle were batched into
                // runtimeConfig.refreshInfiniteSlots, which is reset below - so they have to be
                // refreshed now or they are lost without ever loading an ad
                adService.refreshInfiniteAdSlots(
                  runtimeConfig.refreshInfiniteSlots,
                  config,
                  runtimeConfig
                );
                if (state.runtimeConfig.refreshSlots.length > 0) {
                  adService.refreshQueuedAdSlots(runtimeConfig.refreshSlots, config, runtimeConfig);
                }

                if (state.runtimeConfig.refreshBuckets.length > 0) {
                  state.runtimeConfig.refreshBuckets.forEach(bucket => {
                    adService.refreshBucket(bucket.bucket, config, runtimeConfig, bucket.options);
                  });
                }
                afterRequestAds.forEach(hook => hook('spa-finished'));
                const finishedState: MoliRuntime.state.ISinglePageApp = {
                  ...state,
                  config,
                  state: 'spa-finished',
                  // reset the runtime config for the next requestAds() call cycle
                  nextRuntimeConfig: newNextRuntimeConfig(state),
                  // keep the current runtime config and only reset the refreshSlots
                  runtimeConfig: newEmptyRuntimeConfig(state.runtimeConfig, { keepTargeting: true })
                };
                state = finishedState;
                return finishedState;
              } else if (state.state === 'spa-finished' || state.state === 'spa-requestAds') {
                // this means that a subsequent requestAds call has finished before the previous one.
                // nothing to do here
                getLogger(state.runtimeConfig, window).debug(
                  'MoliGlobal',
                  'A previous requestAds() was slower than the following requestAds() call'
                );
                return state;
              } else {
                return Promise.reject(`reached invalid state [${state.state}]`);
              }
            });
        } else {
          state = {
            state: 'requestAds',
            config: config,
            modules: state.modules,
            runtimeConfig: Object.freeze(state.runtimeConfig)
          };
          return adService
            .initialize(config, state.runtimeConfig, labelService.isLabelConditionMet)
            .then(config => adService.requestAds(config, state.runtimeConfig))
            .then(() => {
              state = {
                state: 'finished',
                config: config,
                runtimeConfig: state.runtimeConfig,
                modules: state.modules
              };
              afterRequestAds.forEach(hook => hook('finished'));
              return Promise.resolve(state);
            })
            .catch(error => {
              getLogger(state.runtimeConfig, window).error('MoliGlobal', error);
              state = {
                state: 'error',
                config: config,
                runtimeConfig: state.runtimeConfig,
                error: error,
                modules: state.modules
              };
              afterRequestAds.forEach(hook => hook('error'));
              return Promise.resolve(state);
            });
        }
      }

      // requestAds is being called while the previous requestAds() hasn't finished yet
      case 'spa-requestAds':
      // in the single page application state we first need to destroy the current setup
      // eslint-disable-next-line no-fallthrough
      case 'spa-finished': {
        if (state.state === 'spa-requestAds') {
          getLogger(state.runtimeConfig, window).debug(
            'MoliGlobal',
            "requestAds is being called while the previous requestAds() hasn't finished yet"
          );
        }
        // create new ABTest values
        setABtestTargeting();
        addDomainLabel(state.config.domain);
        addGeoLabels(state.config.targeting?.geo);

        const { modules } = state;
        const afterRequestAds = state.nextRuntimeConfig.hooks.afterRequestAds;
        const beforeRequestAds = state.nextRuntimeConfig.hooks.beforeRequestAds;

        const currentState = state;

        // call beforeRequestAds hooks to ensure side effects are being applied to the config first
        beforeRequestAds.forEach(hook => {
          try {
            hook(currentState.config, state.runtimeConfig);
          } catch (e) {
            getLogger(state.runtimeConfig, window).error(
              'MoliGlobal',
              'beforeRequestAds hook failed',
              e
            );
          }
        });

        // we can only use the preexisting refreshSlots array and refreshInfiniteSlots if the previous requestAds call finished in time
        const { initialized, href, nextRuntimeConfig } = state;
        // the page this cycle requests ads for. Refresh calls made after the user navigated away from it are
        // queued for the next cycle
        const cycleHref = window.location.href;
        // reset the refreshed slots as they are being batched from now on
        const cycleRuntimeConfig = newEmptyRuntimeConfig(state.nextRuntimeConfig, {
          keepTargeting: true
        });

        // update the state to spa-requestAds and reset the runtime config. All changes will be queued until the next
        // requestAds call.
        state = {
          ...currentState,
          state: 'spa-requestAds',
          href: cycleHref,
          runtimeConfig: cycleRuntimeConfig,
          nextRuntimeConfig: newEmptyRuntimeConfig(state.runtimeConfig)
        };

        return initialized
          .then(config => {
            // don't use the config from the initialized method as we need to alter the config
            // here to allow different key-values for multiple pages
            const validation = config.spa?.validateLocation ?? 'href';
            if (!allowRequestAds(validation, href, window.location)) {
              state = {
                state: 'spa-finished',
                config: config,
                initialized,
                modules,
                href: window.location.href,
                // the current page did not change, so restore the last successful page state
                // drop queued refresh slots from this page since they are page-specific and stale
                runtimeConfig: currentState.runtimeConfig,
                // preserve only targeting intended for the next valid page
                nextRuntimeConfig: newEmptyRuntimeConfig(state.runtimeConfig, {
                  keepTargeting: true
                })
              };
              return Promise.reject(
                `You are trying to refresh ads on the same page, which is not allowed. Using ${validation} for validation.`
              );
            }

            // For single page applications
            return adService.requestAds(config, nextRuntimeConfig).then(() => config);
          })
          .then(requestedConfig => {
            if (
              (state.state === 'spa-requestAds' || state.state === 'spa-finished') &&
              state.runtimeConfig !== cycleRuntimeConfig
            ) {
              // a following requestAds() call has taken over and refreshes the calls queued in its own cycle.
              // The calls queued in this cycle are for a page the user already left.
              getLogger(state.runtimeConfig, window).debug(
                'MoliGlobal',
                'A previous requestAds() was slower than the following requestAds() call'
              );
              return state;
            }
            const runtimeConfig = state.runtimeConfig;
            const config = requestedConfig;
            // if there are refreshAdSlot calls while the requestAds() call is still resolving, there might be new
            // refreshAdSlot or refreshInfiniteAdSlot calls being queued. Now we can refresh them.
            // This must happen before the runtime config is reset.
            adService.refreshInfiniteAdSlots(
              runtimeConfig.refreshInfiniteSlots,
              config,
              runtimeConfig
            );
            if (state.runtimeConfig.refreshSlots.length > 0) {
              adService.refreshQueuedAdSlots(
                state.runtimeConfig.refreshSlots,
                config,
                state.runtimeConfig
              );
            }
            if (state.runtimeConfig.refreshBuckets.length > 0) {
              state.runtimeConfig.refreshBuckets.forEach(bucket => {
                adService.refreshBucket(bucket.bucket, config, runtimeConfig, bucket.options);
              });
            }

            // requesting ads has finished.
            state = {
              state: 'spa-finished',
              config: config,
              initialized,
              modules,
              // if the user navigated during this cycle, the next requestAds() call must not be rejected as the same page
              href: cycleHref,
              runtimeConfig: state.runtimeConfig,
              nextRuntimeConfig: newNextRuntimeConfig(state)
            };
            afterRequestAds.forEach(hook => hook('spa-finished'));
            return state;
          });
      }
      case 'requestAds': {
        getLogger(state.runtimeConfig, window).error(
          'MoliGlobal',
          'Trying to requestAds twice. Already requesting ads.'
        );
        return Promise.reject();
      }
      case 'finished': {
        getLogger(state.runtimeConfig, window).error(
          'MoliGlobal',
          'Trying to requestAds twice. Already finished.'
        );
        return Promise.reject();
      }
      case 'error': {
        getLogger(state.runtimeConfig, window).error(
          'MoliGlobal',
          'Trying to requestAds twice. Already finished, but with an error.',
          state.error
        );
        return Promise.reject();
      }
    }
  }

  /**
   * The runtime config a refresh call made in the `spa-requestAds` state is queued into: the current
   * cycle's, or the next cycle's if the user already navigated away from the page this cycle requests
   * ads for. Uses the same location check as the `spa-finished` state.
   */
  function selectSpaQueue(
    spaState: MoliRuntime.state.ISinglePageApp
  ): MoliRuntime.MoliRuntimeConfig {
    const validateLocation = spaState.config.spa?.validateLocation ?? 'href';
    return allowRefreshAdSlot(validateLocation, spaState.href, window.location)
      ? spaState.runtimeConfig
      : spaState.nextRuntimeConfig;
  }

  /**
   * Queue a refreshAdSlot call with its options, one entry per domId. If a domId is already queued,
   * the last call wins entirely.
   */
  function queueRefreshSlots(
    queue: MoliRuntime.IRefreshSlot[],
    domIds: ReadonlyArray<string>,
    options: MoliRuntime.RefreshAdSlotsOptions | undefined
  ): void {
    domIds.forEach(domId => {
      const index = queue.findIndex(entry => entry.domId === domId);
      if (index !== -1) {
        queue.splice(index, 1);
      }
      queue.push(options ? { domId, options } : { domId });
    });
  }

  function refreshAdSlot(
    domId: string | string[],
    options?: MoliRuntime.RefreshAdSlotsOptions
  ): Promise<'queued' | 'refreshed'> {
    const domIds = typeof domId === 'string' ? [domId] : domId;
    switch (state.state) {
      case 'configurable':
      case 'configured': {
        queueRefreshSlots(state.runtimeConfig.refreshSlots, domIds, options);
        return Promise.resolve('queued');
      }
      // if requestAds is currently called we batch the refreshAdSlot calls until
      // we hit the 'spa-finished' state. If the user already navigated, the call is for the next page.
      case 'spa-requestAds':
        queueRefreshSlots(selectSpaQueue(state).refreshSlots, domIds, options);
        return Promise.resolve('queued');
      // If we arrive in the spa-finished state we refresh slots immediately and don't batch them
      // until the next requestAds() call arrives
      case 'spa-finished':
        const validateLocation = state.config.spa?.validateLocation ?? 'href';
        if (allowRefreshAdSlot(validateLocation, state.href, window.location)) {
          // user hasn't navigated yet, so we directly refresh the slot
          return adService
            .refreshAdSlots(domIds, state.config, state.runtimeConfig, options)
            .then(() => 'refreshed');
        } else {
          // requestAds() hasn't been called yet, but some ad slot is already ready to be requested
          queueRefreshSlots(state.nextRuntimeConfig.refreshSlots, domIds, options);
          return Promise.resolve('queued');
        }
      // if the ad tag is currently requesting ads or already finished doesn't matter
      // slots can be refreshed immediately
      case 'finished':
      case 'requestAds': {
        return adService
          .refreshAdSlots(domIds, state.config, state.runtimeConfig, options)
          .then(() => 'refreshed');
      }
      default: {
        getLogger(state.runtimeConfig, window).error(
          'MoliGlobal',
          `refreshAdSlot is not allowed in state ${state.state}`,
          state.config
        );
        return Promise.reject(`not allowed in state ${state.state}`);
      }
    }
  }

  function refreshInfiniteAdSlot(
    domId: string,
    idOfConfiguredSlot: string
  ): Promise<'queued' | 'refreshed'> {
    switch (state.state) {
      case 'configurable':
      case 'configured': {
        state.runtimeConfig.refreshInfiniteSlots.push({
          artificialDomId: domId,
          idOfConfiguredSlot: idOfConfiguredSlot
        });
        return Promise.resolve('queued');
      }
      // if requestAds is currently called we batch the refreshAdSlot calls until
      // we hit the 'spa-finished' state. If the user already navigated, the call is for the next page.
      case 'spa-requestAds':
        selectSpaQueue(state).refreshInfiniteSlots.push({
          artificialDomId: domId,
          idOfConfiguredSlot: idOfConfiguredSlot
        });
        return Promise.resolve('queued');
      // If we arrive in the spa-finished state we refresh slots immediately and don't batch them
      // until the next requestAds() call arrives
      case 'spa-finished':
        // user hasn't navigated yet so we directly refresh the slot
        const validateLocation = state.config.spa?.validateLocation ?? 'href';
        if (allowRefreshAdSlot(validateLocation, state.href, window.location)) {
          return adService
            .refreshInfiniteAdSlots(
              [{ artificialDomId: domId, idOfConfiguredSlot: idOfConfiguredSlot }],
              state.config,
              state.runtimeConfig
            )
            .then(() => 'refreshed');
        } else {
          // requestAds() hasn't been called yet, but some ad slot is already ready to be requested.
          // Queue into nextRuntimeConfig - the runtime config that the next requestAds() cycle
          // hands to adService - mirroring how refreshAdSlot queues into
          // nextRuntimeConfig.refreshSlots. state.runtimeConfig is reset on the transition and
          // would silently drop the slot.
          state.nextRuntimeConfig.refreshInfiniteSlots.push({
            artificialDomId: domId,
            idOfConfiguredSlot: idOfConfiguredSlot
          });
          return Promise.resolve('queued');
        }
      // if the ad tag is currently requesting ads or already finished doesn't matter
      // slots can be refreshed immediately
      case 'finished':
      case 'requestAds': {
        return adService
          .refreshInfiniteAdSlots(
            [{ artificialDomId: domId, idOfConfiguredSlot: idOfConfiguredSlot }],
            state.config,
            state.runtimeConfig
          )
          .then(() => 'refreshed');
      }
      default: {
        getLogger(state.runtimeConfig, window).error(
          'MoliGlobal',
          `refreshInfiniteAdSlot is not allowed in state ${state.state}`,
          state.config
        );
        return Promise.reject(`not allowed in state ${state.state}`);
      }
    }
  }

  function refreshBucket(
    bucket: string,
    options?: MoliRuntime.RefreshAdSlotsOptions
  ): Promise<'queued' | 'refreshed'> {
    switch (state.state) {
      case 'configurable': {
        state.runtimeConfig.refreshBuckets.push({ bucket, options });
        return Promise.resolve('queued');
      }
      case 'configured': {
        state.runtimeConfig.refreshBuckets.push({ bucket, options });
        return Promise.resolve('queued');
      }
      // if requestAds is currently called we batch the refreshAdSlot calls until
      // we hit the 'spa-finished' state. If the user already navigated, the call is for the next page.
      case 'spa-requestAds': {
        selectSpaQueue(state).refreshBuckets.push({ bucket, options });
        return Promise.resolve('queued');
      }
      // If we arrive in the spa-finished state we refresh slots immediately and don't batch them
      // until the next requestAds() call arrives
      case 'spa-finished': {
        // user hasn't navigated yet so we directly refresh the slot
        const validateLocation = state.config.spa?.validateLocation ?? 'href';
        if (allowRefreshAdSlot(validateLocation, state.href, window.location)) {
          // user hasn't navigated yet, so we directly refresh the slot
          return adService
            .refreshBucket(bucket, state.config, state.runtimeConfig, options)
            .then(() => 'refreshed');
        } else {
          // requestAds() hasn't been called yet, but some ad slot is already ready to be requested
          state.nextRuntimeConfig.refreshBuckets.push({ bucket, options });
          return Promise.resolve('queued');
        }
      }
      // if the ad tag is currently requesting ads or already finished doesn't matter
      // slots can be refreshed immediately
      case 'finished':
      case 'requestAds': {
        return adService
          .refreshBucket(bucket, state.config, state.runtimeConfig, options)
          .then(() => 'refreshed');
      }
      default: {
        getLogger(state.runtimeConfig, window).error(
          'MoliGlobal',
          `refreshAdSlot is not allowed in state ${state.state}`,
          state.config
        );
        return Promise.reject(`not allowed in state ${state.state}`);
      }
    }
  }

  function rewardedAd(): Promise<MoliRuntime.RewardedAdResult> {
    switch (state.state) {
      // the rewarded ad waterfall requires the main ad pipeline to have run (ADR-0003),
      // which guarantees that consent (CMP) has been resolved before any rewarded script
      // fires. Calls made earlier are queued and resolve once the pipeline has finished.
      case 'configurable':
      case 'configured':
      case 'requestAds':
      case 'spa-requestAds': {
        return new Promise<MoliRuntime.RewardedAdResult>(resolve => {
          // the hook arrays are shared across requestAds() cycles in single page apps,
          // so the hook must only run once
          let queued = true;
          state.runtimeConfig.hooks.afterRequestAds.push(afterState => {
            if (!queued) {
              return;
            }
            queued = false;
            if (afterState === 'error') {
              resolve({ state: 'error', reason: 'ad-tag-error' });
            } else {
              adService.rewardedAd().then(resolve);
            }
          });
        });
      }
      case 'finished':
      case 'spa-finished': {
        return adService.rewardedAd();
      }
      case 'error': {
        getLogger(state.runtimeConfig, window).error(
          'MoliGlobal',
          `rewardedAd is not allowed in state ${state.state}`
        );
        return Promise.resolve({ state: 'error', reason: 'ad-tag-error' });
      }
    }
  }

  function triggerDelay(): void {
    window.dispatchEvent(new CustomEvent('h5v.trigger-delay'));
    return;
  }

  function getState(): MoliRuntime.state.States {
    return state.state;
  }

  function openConsole(path?: string): void {
    switch (state.state) {
      case 'configurable': {
        getLogger(state.runtimeConfig, window).error(
          'MoliGlobal',
          'Cannot open console before configuration'
        );
        break;
      }
      default: {
        assetLoaderService
          .loadScript({
            assetUrl:
              path ??
              `https://highfivve.github.io/moli-ad-tag/assets/bundle/v${packageJson.version}/console.js`,
            loadMethod: AssetLoadMethod.TAG,
            name: 'moli-debugger'
          })
          .catch(error => console.error('failed to load moli debugger', error));
      }
    }
  }

  /**
   * Set a fixed ABtest key-value to allow
   *
   * - floor price optimizations
   * - traffic shaping
   *
   * You can override the key-value with a query parameter `?ABtest=[1-100]`.
   *
   */
  function setABtestTargeting(): void {
    const abTestValues = getAbTestValues(window, QueryParameters.abTest, BrowserStorageKeys.abTest);
    const abTestValue =
      abTestValues.length > 0 ? Number(abTestValues[0].value) : Math.floor(Math.random() * 100) + 1;

    setConfig({ targeting: { [QueryParameters.abTest]: abTestValue.toString() } });
  }

  function addDomainLabel(domainFromConfig?: string): void {
    // make the apex domain available for every request. This allows for granular domain level targeting.
    // note that there's no fallback mechanism now, which leaves "translate" pages or iframe integrations unsupported
    const domain =
      domainFromConfig || extractTopPrivateDomainFromHostname(window.location.hostname);
    if (domain) {
      setConfig({ labels: [domain] });
    }
  }

  function addGeoLabels(geoFromConfig?: googleAdManager.GeoConfig): void {
    const { country, continent } = geoFromConfig ?? detectGeoFromBrowser(window);
    const labels = [country, continent].filter((label): label is string => !!label);
    if (labels.length > 0) {
      setConfig({ labels });
    }
  }

  /**
   * @deprecated use `setConfig({ audience })` instead
   */
  function setAudience(audience: MoliRuntime.AudienceTargeting): void {
    setConfig({ audience: audience });
  }

  /**
   * Validates and applies a `setConfig()` partial - see ADR 0011. Invalid fields are dropped
   * (logged as a warning) rather than throwing, so one bad field never blocks the rest of the
   * overlay. Fields other than `adVolume` have no validation - they're passed through as-is,
   * matching the current dedicated setters' behavior.
   *
   * @param partial the raw overlay passed to `setConfig()`
   */
  function validateConfigOverrides(
    partial: MoliRuntime.MoliRuntimeConfigOverrides
  ): MoliRuntime.MoliRuntimeConfigOverrides {
    const validated: MoliRuntime.MoliRuntimeConfigOverrides = {
      labels: partial.labels,
      targeting: partial.targeting,
      ortb2: partial.ortb2,
      audience: partial.audience,
      adUnitPathVariables: partial.adUnitPathVariables
    };
    if (partial.adVolume !== undefined) {
      if (Number.isInteger(partial.adVolume) && partial.adVolume >= 1 && partial.adVolume <= 10) {
        validated.adVolume = partial.adVolume;
      } else {
        getLogger(state.runtimeConfig, window).warn(
          'MoliGlobal',
          `Ignoring invalid adVolume in setConfig(): ${partial.adVolume}. Must be an integer between 1 and 10.`
        );
      }
    }
    return validated;
  }

  /**
   * Applies a validated `setConfig()` overlay onto a runtime config, one field at a time, using
   * each field's own merge semantics - see `MoliRuntime.MoliRuntimeConfigOverrides`. Unlike a
   * blanket `Object.assign`, this preserves `labels`' append and `targeting`'s per-key merge
   * behavior instead of clobbering the existing arrays/objects.
   *
   * @param target the `runtimeConfig`/`nextRuntimeConfig` to apply the overlay onto
   * @param validated the validated overlay - see `validateConfigOverrides`
   */
  function applyConfigOverrides(
    target: MoliRuntime.MoliRuntimeConfig,
    validated: MoliRuntime.MoliRuntimeConfigOverrides
  ): void {
    if (validated.adVolume !== undefined) {
      target.adVolume = validated.adVolume;
    }
    if (validated.labels !== undefined) {
      target.labels.push(...validated.labels);
    }
    if (validated.targeting !== undefined) {
      Object.assign(target.keyValues, validated.targeting);
    }
    if (validated.ortb2 !== undefined) {
      mergeDeep(target.ortb2, validated.ortb2);
    }
    if (validated.audience !== undefined) {
      target.audience = validated.audience;
    }
    if (validated.adUnitPathVariables !== undefined) {
      target.adUnitPathVariables = validated.adUnitPathVariables;
    }
  }

  function setConfig(partial: MoliRuntime.MoliRuntimeConfigOverrides): void {
    const validated = validateConfigOverrides(partial);
    switch (state.state) {
      case 'configurable':
      case 'configured': {
        applyConfigOverrides(state.runtimeConfig, validated);
        break;
      }

      case 'spa-finished':
      case 'spa-requestAds': {
        applyConfigOverrides(state.nextRuntimeConfig, validated);
        break;
      }
      default: {
        getLogger(state.runtimeConfig, window).error(
          'MoliGlobal',
          `Setting config after configuration: ${JSON.stringify(partial)}`
        );
        break;
      }
    }
  }

  /**
   * This functions creates a new runtime configuration from the previous one, if one exists.
   * It's important to note that some state is persistent across multiple requestAds() calls, because they are only set
   * once and use for the entire session time. This includes
   *
   * - hooks , because they are usually set once on the initial load and are not expected to change
   * - adUnitPathVariables , because domain & device do not chain during a session
   * - logger , configured once and not expected to change
   *
   * The following values are reset to an empty state:
   *
   * - labels , they are only valid for the current page
   * - keyValues , they are only valid for the current page
   * - ortb2 , page content is only valid for the current page
   * - refreshSlots , slots that have been refreshed, must be explicitly refreshed again
   * - refreshInfiniteSlots , slots that have been refreshed, must be explicitly refreshed again
   *
   * @param previous
   * @param options
   */
  function newEmptyRuntimeConfig(
    previous?: MoliRuntime.MoliRuntimeConfig,
    options?: {
      /** if true, the labels, keyValues and ortb2 are kept from the previous runtime config */
      keepTargeting: boolean;
    }
  ): MoliRuntime.MoliRuntimeConfig {
    return {
      environment: previous?.environment ?? 'production',
      // reusing the previous hooks as they are usually set once on the initial load
      hooks: {
        beforeRequestAds: previous?.hooks.beforeRequestAds ?? [],
        afterRequestAds: previous?.hooks.afterRequestAds ?? []
      },
      logger: previous?.logger ?? undefined,
      // all these values always depend on the current page and must be reset to an empty state
      adUnitPathVariables:
        options?.keepTargeting === true ? (previous?.adUnitPathVariables ?? {}) : {},
      labels: options?.keepTargeting === true ? (previous?.labels ?? []) : [],
      keyValues: options?.keepTargeting === true ? (previous?.keyValues ?? {}) : {},
      ortb2: options?.keepTargeting === true ? (previous?.ortb2 ?? {}) : {},
      refreshSlots: [],
      refreshInfiniteSlots: [],
      refreshBuckets: [],
      // the pipeline is always reset to an empty state as they can be altered after the first requestAds() call.
      // stacking up pipeline steps would lead to unexpected behavior, when the same step is added multiple times.
      adPipelineConfig: {
        initSteps: [],
        configureSteps: [],
        prepareRequestAdsSteps: [],
        requestBidsSteps: [],
        // this handler must be kept in order to have it available in single page applications for
        // in later calls - The prebidBidsBackHandler is a strange construct, only necessary because
        // we cannot deterministicly know the auction end and react on it.
        prebidBidsBackHandler: previous?.adPipelineConfig.prebidBidsBackHandler ?? []
      }
    };
  }

  /**
   * A new empty runtime config for the next requestAds() cycle, created when a single page application
   * cycle finishes. It keeps the refresh calls already queued for the next cycle, i.e. calls made in the
   * `spa-requestAds` state after the user navigated.
   *
   * @param current the state of the finishing cycle
   */
  function newNextRuntimeConfig(
    current: MoliRuntime.state.IStateMachine
  ): MoliRuntime.MoliRuntimeConfig {
    const empty = newEmptyRuntimeConfig(current.runtimeConfig);
    if (current.state !== 'spa-requestAds' && current.state !== 'spa-finished') {
      return empty;
    }
    const queued = current.nextRuntimeConfig;
    return {
      ...empty,
      refreshSlots: queued.refreshSlots,
      refreshInfiniteSlots: queued.refreshInfiniteSlots,
      refreshBuckets: queued.refreshBuckets
    };
  }

  const que = {
    push(cmd: MoliRuntime.MoliCommand): void {
      cmd(moliWindow.moli);
    }
  };

  return {
    que: que,
    version: packageJson.version,
    setTargeting: setTargeting,
    addLabel: addLabel,
    setLogger: setLogger,
    setAdUnitPathVariables: setAdUnitPathVariables,
    resolveAdUnitPath: resolveAdUnitPath,
    beforeRequestAds: beforeRequestAds,
    afterRequestAds: afterRequestAds,
    getConfig: getConfig,
    getRuntimeConfig: getRuntimeConfig,
    getPageTargeting: getPageTargeting,
    registerModule: registerModule,
    configure: configure,
    requestAds: requestAds,
    refreshAdSlot: refreshAdSlot,
    refreshBucket: refreshBucket,
    refreshInfiniteAdSlot: refreshInfiniteAdSlot,
    rewardedAd: rewardedAd,
    triggerDelay: triggerDelay,
    getState: getState,
    openConsole: openConsole,
    setAudience: setAudience,
    setConfig: setConfig,
    addEventListener: eventService.addEventListener,
    removeEventListener: eventService.removeEventListener
  };
};
