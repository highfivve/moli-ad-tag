import { createDom } from '../stubs/browserEnvSetup';
import { expect, use } from 'chai';
import sinonChai from 'sinon-chai';
import chaiAsPromised from 'chai-as-promised';
import * as Sinon from 'sinon';
import { MoliRuntime } from '../types/moliRuntime';
import { createMoliTag } from './moli';
import { initAdTag } from './moliGlobal';
import { createGoogletagStub, googleAdSlotStub } from '../stubs/googletagStubs';
import { pbjsStub } from '../stubs/prebidjsStubs';
import { emptyConfig, newEmptyConfig, newNoopLogger } from '../stubs/moliStubs';
import IConfigurable = MoliRuntime.state.IConfigurable;
import ISinglePageApp = MoliRuntime.state.ISinglePageApp;
import { IModule } from '../types/module';
import { tcData, tcfapiFunction } from '../stubs/consentStubs';
import { googletag } from '../types/googletag';
import { prebidjs } from '../types/prebidjs';
import { BrowserStorageKeys } from '../util/browserStorageKeys';
import { JSDOM } from 'jsdom';
import { dummySupplyChainNode } from '../stubs/schainStubs';
import { AdSlot, Environment, modules, MoliConfig, spa } from '../types/moliConfig';
import MoliTag = MoliRuntime.MoliTag;
import state = MoliRuntime.state;
import {
  AdPipeline,
  ConfigureStep,
  IAdPipelineRunOptions,
  InitStep,
  LOW_PRIORITY,
  mkConfigureStep,
  mkInitStep,
  mkPrepareRequestAdsStep,
  PrepareRequestAdsStep
} from './adPipeline';
import * as spaModule from 'ad-tag/ads/spa';

// setup sinon-chai
use(sinonChai);
use(chaiAsPromised);

describe('moli', () => {
  // single sandbox instance to create spies and stubs
  const sandbox = Sinon.createSandbox();

  let dom: JSDOM;
  let jsDomWindow: Window &
    googletag.IGoogleTagWindow &
    prebidjs.IPrebidjsWindow &
    MoliRuntime.MoliWindow;
  let domIdCounter: number;
  let mkAdSlotInDOM: () => AdSlot;
  let defaultSlots: AdSlot[];
  let defaultConfig: MoliConfig;

  const fakeModule: IModule = {
    description: '',
    moduleType: 'cmp',
    name: '',
    configKey: 'custom',
    config__(): Object | null {
      return null;
    },
    configure__(): void {
      return;
    },
    initSteps__(): InitStep[] {
      return [];
    },
    configureSteps__(): ConfigureStep[] {
      return [];
    },
    prepareRequestAdsSteps__(): PrepareRequestAdsStep[] {
      return [];
    }
  };

  beforeEach(() => {
    dom = createDom();
    jsDomWindow = dom.window as any;
    jsDomWindow.pbjs = pbjsStub;
    domIdCounter = 0;

    mkAdSlotInDOM = () => {
      domIdCounter = domIdCounter + 1;
      const domId = `dom-id-${domIdCounter}`;
      const adDiv = jsDomWindow.document.createElement('div');
      adDiv.id = domId;
      jsDomWindow.document.body.appendChild(adDiv);
      return {
        domId: domId,
        adUnitPath: `/123/ad-unit-${domIdCounter}`,
        sizes: [],
        position: 'in-page',
        sizeConfig: [],
        behaviour: { loaded: 'eager' }
      };
    };

    defaultSlots = [mkAdSlotInDOM()];
    defaultConfig = {
      ...emptyConfig,
      slots: defaultSlots
    };

    dom.window.googletag = createGoogletagStub();
    dom.window.__tcfapi = tcfapiFunction(tcData);
    sandbox.stub(dom.window.document, 'readyState').get(() => 'complete');
  });

  after(() => {
    // bring everything back to normal after tests
    sandbox.restore();
  });

  afterEach(() => {
    sandbox.reset();
    sandbox.restore();
  });

  describe('init ad tag', () => {
    it('should initialize the global moli variable', () => {
      const moliWindow = jsDomWindow as unknown as MoliRuntime.MoliWindow;
      expect(moliWindow.moli).to.be.undefined;
      const moli = initAdTag(moliWindow);
      expect(moliWindow.moli).to.be.equal(moli);
    });

    it('should process the global command queue', () => {
      const moliWindow = jsDomWindow as unknown as MoliRuntime.MoliWindow;
      const cmd1Spy = sandbox.spy();
      const cmd2Spy = sandbox.spy();
      moliWindow.moli = { que: [cmd1Spy, cmd2Spy] } as any;
      const moli = initAdTag(moliWindow);
      expect(cmd1Spy).to.have.been.calledOnceWithExactly(moli);
      expect(cmd2Spy).to.have.been.calledOnceWithExactly(moli);
    });
  });

  describe('state machine', () => {
    it('should start in configurable state', () => {
      const adTag = createMoliTag(jsDomWindow);
      expect(adTag.getState()).to.be.eq('configurable');
    });

    it('should stay in configurable state after setTargeting()', () => {
      const adTag = createMoliTag(jsDomWindow);
      adTag.setTargeting('key', 'value');
      expect(adTag.getState()).to.be.eq('configurable');
    });

    it('should transition into configured state after configure()', () => {
      const adTag = createMoliTag(jsDomWindow);
      adTag.configure(defaultConfig);
      expect(adTag.getState()).to.be.eq('configured');
    });

    it('should stay in configured state after setTargeting()', () => {
      const adTag = createMoliTag(jsDomWindow);
      adTag.configure(defaultConfig);
      adTag.setTargeting('key', 'value');
      expect(adTag.getState()).to.be.eq('configured');
    });

    it('should transition into requestAds state after requestAds()', async () => {
      const adTag = createMoliTag(jsDomWindow);
      await adTag.configure(defaultConfig);
      const finished = adTag.requestAds();
      expect(adTag.getState()).to.be.eq('requestAds');
      const finishedState = await finished;
      expect(finishedState.state).to.be.eq('finished');
    });

    it('should stay in configurable state after requestAds() and set initialize to true', async () => {
      const adTag = createMoliTag(jsDomWindow);
      const finished = adTag.requestAds();
      expect(adTag.getState()).to.be.eq('configurable');
      const state = await finished;
      expect(state.state).to.be.eq('configurable');
      const configurableState: IConfigurable = state as IConfigurable;
      expect(configurableState.initialize).to.be.true;
    });

    it('should stay in spa state if single page app is enabled and requestAds is called multiple times', async () => {
      dom.reconfigure({
        url: 'https://localhost/page-one'
      });
      const adTag = createMoliTag(jsDomWindow);
      await adTag.configure({ ...defaultConfig, spa: { enabled: true, validateLocation: 'href' } });
      expect(adTag.getState()).to.be.eq('configured');
      const state1 = await adTag.requestAds();
      expect(state1.state).to.be.eq('spa-finished');
      const spaState1: ISinglePageApp = state1 as ISinglePageApp;
      expect(spaState1.config).to.be.ok;
      dom.reconfigure({
        url: 'https://localhost/page-two'
      });
      let state2 = await adTag.requestAds();
      expect(state2.state).to.be.eq('spa-finished');
      const spaState2: ISinglePageApp = state2 as ISinglePageApp;
      expect(spaState2.config).to.be.ok;
    });

    it('should stay in spa state if single page app is enabled and requestAds is called multiple times with validationLocation none', async () => {
      dom.reconfigure({
        url: 'https://localhost/page-one'
      });
      const adTag = createMoliTag(jsDomWindow);
      await adTag.configure({ ...defaultConfig, spa: { enabled: true, validateLocation: 'none' } });
      expect(adTag.getState()).to.be.eq('configured');
      const state1 = await adTag.requestAds();
      expect(state1.state).to.be.eq('spa-finished');
      const spaState1: ISinglePageApp = state1 as ISinglePageApp;
      expect(spaState1.config).to.be.ok;
      let state2 = await adTag.requestAds();
      expect(state2.state).to.be.eq('spa-finished');
      const spaState2: ISinglePageApp = state2 as ISinglePageApp;
      expect(spaState2.config).to.be.ok;
    });

    it('should fail in spa state if single page app is enabled and requestAds is called multiple times without changing the window.location.href', () => {
      dom.reconfigure({
        url: 'https://localhost/page-one'
      });
      const adTag = createMoliTag(jsDomWindow);
      adTag.configure({ ...defaultConfig, spa: { enabled: true, validateLocation: 'href' } });
      expect(adTag.getState()).to.be.eq('configured');
      return adTag
        .requestAds()
        .then(state => {
          expect(state.state).to.be.eq('spa-finished');
          const spaState: ISinglePageApp = state as ISinglePageApp;
          expect(spaState.config).to.be.ok;
          return adTag.requestAds();
        })
        .then(
          () => {
            expect.fail();
          },
          error => {
            expect(error.toString()).to.be.equal(
              'You are trying to refresh ads on the same page, which is not allowed. Using href for validation.'
            );
          }
        );
    });

    it('should return to spa-finished after a same-page rejection so requestAds can succeed after navigation', async () => {
      dom.reconfigure({
        url: 'https://localhost/page-one'
      });
      const adTag = createMoliTag(jsDomWindow);
      await adTag.configure({ ...defaultConfig, spa: { enabled: true, validateLocation: 'href' } });

      const initialState = await adTag.requestAds();
      expect(initialState.state).to.be.eq('spa-finished');

      try {
        await adTag.requestAds();
        expect.fail();
      } catch (error: any) {
        expect(error.toString()).to.be.equal(
          'You are trying to refresh ads on the same page, which is not allowed. Using href for validation.'
        );
      }

      expect(adTag.getState()).to.be.eq('spa-finished');

      dom.reconfigure({
        url: 'https://localhost/page-two'
      });

      const stateAfterNavigation = await adTag.requestAds();
      expect(stateAfterNavigation.state).to.be.eq('spa-finished');
      const spaState: ISinglePageApp = stateAfterNavigation as ISinglePageApp;
      expect(spaState.config).to.be.ok;
    });

    it('should preserve next-page targeting across a same-page requestAds rejection', async () => {
      dom.reconfigure({
        url: 'https://localhost/page-one'
      });
      const adTag = createMoliTag(jsDomWindow);
      await adTag.configure({
        ...defaultConfig,
        spa: { enabled: true, validateLocation: 'href' },
        targeting: {
          keyValues: { keyFromAdConfig: 'value' },
          labels: []
        }
      });

      await adTag.requestAds();

      adTag.setTargeting('nextPageKey', 'next-page-value');

      try {
        await adTag.requestAds();
        expect.fail();
      } catch (error: any) {
        expect(error.toString()).to.be.equal(
          'You are trying to refresh ads on the same page, which is not allowed. Using href for validation.'
        );
      }

      expect(adTag.getState()).to.be.eq('spa-finished');
      expect(adTag.getPageTargeting().keyValues).to.not.have.property(
        'nextPageKey',
        'next-page-value'
      );

      dom.reconfigure({
        url: 'https://localhost/page-two'
      });

      await adTag.requestAds();

      expect(adTag.getPageTargeting().keyValues).to.include({
        keyFromAdConfig: 'value',
        nextPageKey: 'next-page-value'
      });
    });

    it('should drop queued refresh slots after a same-page requestAds rejection', async () => {
      dom.reconfigure({
        url: 'https://localhost/page-one'
      });

      const slots: AdSlot[] = [{ ...mkAdSlotInDOM(), behaviour: { loaded: 'manual' } }];
      const adTag = createMoliTag(jsDomWindow);
      const refreshSpy = sandbox.spy(jsDomWindow.googletag.pubads(), 'refresh');

      await adTag.configure({
        ...defaultConfig,
        slots,
        spa: { enabled: true, validateLocation: 'href' }
      });
      await adTag.requestAds();

      const rejectedRequestAds = adTag.requestAds();
      const refreshResponse = await adTag.refreshAdSlot(slots[0].domId);
      expect(refreshResponse).to.be.eq('queued');

      try {
        await rejectedRequestAds;
        expect.fail();
      } catch (error: any) {
        expect(error.toString()).to.be.equal(
          'You are trying to refresh ads on the same page, which is not allowed. Using href for validation.'
        );
      }

      expect(adTag.getState()).to.be.eq('spa-finished');
      // queued refresh slots from the failed request are dropped because they are page-specific
      expect(adTag.getRuntimeConfig().refreshSlots).to.be.empty;

      refreshSpy.resetHistory();
      dom.reconfigure({
        url: 'https://localhost/page-two'
      });

      await adTag.requestAds();

      // the old slot IDs from page-1 should not be refreshed on page-2 (they don't exist there)
      expect(refreshSpy).to.not.have.been.called;
    });
  });

  describe('registerModule()', () => {
    it('should init modules in the requestAds call', async () => {
      const adTag = createMoliTag(jsDomWindow);
      const config = {
        ...newEmptyConfig(defaultSlots),
        modules: {
          custom: { enabled: true }
        }
      };

      const initStep: InitStep = mkInitStep('fake-init', () => Promise.resolve());
      const configuredStep: ConfigureStep = mkConfigureStep('fake-configure', () =>
        Promise.resolve()
      );
      const prepareRequestAdsStep: PrepareRequestAdsStep = mkPrepareRequestAdsStep(
        'fake-prepare',
        LOW_PRIORITY,
        () => Promise.resolve()
      );

      const module: IModule = {
        ...fakeModule,
        name: 'custom',
        initSteps__: (): InitStep[] => [initStep],
        configureSteps__: (): ConfigureStep[] => [configuredStep],
        prepareRequestAdsSteps__: (): PrepareRequestAdsStep[] => [prepareRequestAdsStep]
      };

      adTag.registerModule(module);
      await adTag.configure(config);
      await adTag.requestAds();

      expect(adTag.getRuntimeConfig().adPipelineConfig.initSteps).to.have.length(1);
      expect(adTag.getRuntimeConfig().adPipelineConfig.initSteps).to.have.deep.members([initStep]);

      expect(adTag.getRuntimeConfig().adPipelineConfig.configureSteps).to.have.length(1);
      expect(adTag.getRuntimeConfig().adPipelineConfig.configureSteps).to.have.deep.members([
        configuredStep
      ]);

      expect(adTag.getRuntimeConfig().adPipelineConfig.prepareRequestAdsSteps).to.have.length(1);
      expect(adTag.getRuntimeConfig().adPipelineConfig.prepareRequestAdsSteps).to.have.deep.members(
        [prepareRequestAdsStep]
      );
    });

    it('should add pipeline steps', async () => {
      const testModule = {
        ...fakeModule,
        name: 'pubstack',
        configKey: 'pubstack' as const
      };
      const configureSpy = sandbox.spy(testModule, 'configure__');
      const adTag = createMoliTag(jsDomWindow);
      const moduleConfig: modules.ModulesConfig = {
        pubstack: {
          enabled: true,
          tagId: '123-fake'
        }
      };
      const config: MoliConfig = { ...newEmptyConfig(defaultSlots), modules: moduleConfig };

      adTag.registerModule(testModule);
      await adTag.configure(config);
      await adTag.requestAds();

      expect(configureSpy).to.have.been.calledOnce;
      expect(configureSpy).to.have.been.calledWithMatch(config.modules);
    });

    it('should configure modules and add steps to pipeline when requestAds is false', async () => {
      const adTag = createMoliTag(jsDomWindow);
      const configureSpy = sandbox.spy();
      const initStepSpy = sandbox.spy();
      const configureStepSpy = sandbox.spy();
      const prepareRequestAdsStepSpy = sandbox.spy();

      const prepareRequestAdsStep = mkPrepareRequestAdsStep(
        'prep-step',
        1,
        prepareRequestAdsStepSpy
      );

      adTag.registerModule({
        name: 'pubstack',
        configKey: 'pubstack',
        moduleType: 'prebid',
        description: 'test-module',
        config__(): Object | null {
          return null;
        },
        configure__: configureSpy,
        initSteps__(): InitStep[] {
          return [initStepSpy];
        },
        configureSteps__(): ConfigureStep[] {
          return [configureStepSpy];
        },
        prepareRequestAdsSteps__(): PrepareRequestAdsStep[] {
          return [prepareRequestAdsStep];
        }
      });

      const configWithModules: MoliConfig = {
        ...defaultConfig,
        modules: { pubstack: { enabled: true, tagId: 'xxxx' } },
        requestAds: false
      };
      const configureResult = await adTag.configure(configWithModules);

      expect(configureResult).to.be.ok;
      expect(configureResult?.state).to.be.eq('configured');
      expect(configureResult?.modules).to.have.length(1);

      // After configure(), modules should not be configured yet when requestAds is false
      expect(configureSpy).to.have.not.been.called;

      // Pipeline steps should not be added yet
      expect(configureResult?.runtimeConfig.adPipelineConfig.initSteps).to.have.length(0);
      expect(configureResult?.runtimeConfig.adPipelineConfig.configureSteps).to.have.length(0);
      expect(configureResult?.runtimeConfig.adPipelineConfig.prepareRequestAdsSteps).to.have.length(
        0
      );

      // Now call requestAds() to trigger module configuration
      const requestAdsResult = await adTag.requestAds();

      expect(requestAdsResult).to.be.ok;
      expect(requestAdsResult?.modules).to.have.length(1);

      // After requestAds(), modules should be configured
      expect(configureSpy).calledOnce;
      expect(configureSpy).calledOnceWithExactly(configWithModules.modules);

      // Pipeline steps should now be added
      expect(requestAdsResult?.runtimeConfig.adPipelineConfig.initSteps).to.have.deep.equals([
        initStepSpy
      ]);
      expect(requestAdsResult?.runtimeConfig.adPipelineConfig.configureSteps).to.have.deep.equals([
        configureStepSpy
      ]);
      expect(
        requestAdsResult?.runtimeConfig.adPipelineConfig.prepareRequestAdsSteps
      ).to.have.deep.equals([prepareRequestAdsStep]);

      // After requestAds() runs the pipeline, these steps should be executed
      expect(initStepSpy).to.have.been.called;
      expect(configureStepSpy).to.have.been.called;
      expect(prepareRequestAdsStepSpy).to.have.been.called;
    });

    it('should configure modules and add steps to pipeline immediately when requestAds is true', async () => {
      const adTag = createMoliTag(jsDomWindow);
      const configureSpy = sandbox.spy();
      const initStepSpy = sandbox.spy();
      const configureStepSpy = sandbox.spy();
      const prepareRequestAdsStepSpy = sandbox.spy();

      const prepareRequestAdsStep = mkPrepareRequestAdsStep(
        'prep-step',
        1,
        prepareRequestAdsStepSpy
      );

      adTag.registerModule({
        name: 'pubstack',
        configKey: 'pubstack',
        moduleType: 'prebid',
        description: 'test-module',
        config__(): Object | null {
          return null;
        },
        configure__: configureSpy,
        initSteps__(): InitStep[] {
          return [initStepSpy];
        },
        configureSteps__(): ConfigureStep[] {
          return [configureStepSpy];
        },
        prepareRequestAdsSteps__(): PrepareRequestAdsStep[] {
          return [prepareRequestAdsStep];
        }
      });

      const configWithModules: MoliConfig = {
        ...defaultConfig,
        modules: { pubstack: { enabled: true, tagId: 'xxxx' } },
        requestAds: true
      };

      // When requestAds is true, configure() should automatically call requestAds()
      const result = await adTag.configure(configWithModules);

      expect(result).to.be.ok;
      expect(result?.state).to.be.eq('finished'); // Should be finished, not configured
      expect(result?.modules).to.have.length(1);

      // Modules should be configured immediately since requestAds was called
      expect(configureSpy).calledOnce;
      expect(configureSpy).calledOnceWithExactly(configWithModules.modules);

      // Pipeline steps should be added immediately
      expect(result?.runtimeConfig.adPipelineConfig.initSteps).to.have.deep.equals([initStepSpy]);
      expect(result?.runtimeConfig.adPipelineConfig.configureSteps).to.have.deep.equals([
        configureStepSpy
      ]);
      expect(result?.runtimeConfig.adPipelineConfig.prepareRequestAdsSteps).to.have.deep.equals([
        prepareRequestAdsStep
      ]);

      // When requestAds is true, configure() automatically calls requestAds() which executes the pipeline
      expect(initStepSpy).to.have.been.called;
      expect(configureStepSpy).to.have.been.called;
      expect(prepareRequestAdsStepSpy).to.have.been.called;
    });

    it('should look up module config via configKey, not name (GD-10104)', async () => {
      // Regression test: a module whose display `name` differs from its `configKey`. The config is
      // stored under `configKey`, so the module-configure loop must key off `configKey`. Keying off
      // `name` (the previous behaviour) leaves `base` undefined and silently skips configuration.
      const adTag = createMoliTag(jsDomWindow);
      const configureSpy = sandbox.spy();

      adTag.registerModule({
        // free-form display name that intentionally differs from the config key
        name: 'the-pubstack-module',
        configKey: 'pubstack',
        moduleType: 'reporting',
        description: 'test-module',
        config__(): Object | null {
          return null;
        },
        configure__: configureSpy,
        initSteps__(): InitStep[] {
          return [];
        },
        configureSteps__(): ConfigureStep[] {
          return [];
        },
        prepareRequestAdsSteps__(): PrepareRequestAdsStep[] {
          return [];
        }
      });

      const configWithModules: MoliConfig = {
        ...defaultConfig,
        modules: { pubstack: { enabled: true, tagId: 'xxxx' } },
        requestAds: true
      };
      await adTag.configure(configWithModules);

      // the module must have been configured with the config stored under its `configKey`
      expect(configureSpy).calledOnce;
      expect(configureSpy).calledOnceWithExactly(configWithModules.modules);
    });
  });

  describe('requestAds', () => {
    describe('configurable state', () => {
      it('should add localhost as domain label in config', async () => {
        const adTag = createMoliTag(jsDomWindow);
        await adTag.requestAds();
        await adTag.configure(newEmptyConfig());
        const targeting = adTag.getPageTargeting();
        const labels = targeting?.labels;
        expect(labels).to.be.ok;
        expect(labels).to.contain.oneOf(['localhost']);
      });

      it('should add apexDomain as domain label in config', async () => {
        dom.reconfigure({
          url: 'https://example.com'
        });
        const adTag = createMoliTag(jsDomWindow);
        await adTag.requestAds();
        await adTag.configure(newEmptyConfig());
        const targeting = adTag.getPageTargeting();
        expect(targeting.labels).to.be.ok;
        expect(targeting.labels).to.contain.oneOf(['example.com']);
      });
    });

    describe('configured state', () => {
      it('should add ABtest targeting', async () => {
        const adTag = createMoliTag(jsDomWindow);
        await adTag.configure(newEmptyConfig());
        await adTag.requestAds();
        const targeting = adTag.getPageTargeting();
        expect(targeting.keyValues).to.be.ok;
        expect(targeting.keyValues.ABtest).to.be.ok;
      });

      it('should localhost as domain label in config', async () => {
        const adTag = createMoliTag(jsDomWindow);
        await adTag.configure(newEmptyConfig());
        await adTag.requestAds();
        const targeting = adTag.getPageTargeting();
        expect(targeting.labels).to.contain.oneOf(['localhost']);
      });

      it('should add top private domain as domain label in config', async () => {
        dom.reconfigure({
          url: 'https://example.com'
        });
        const adTag = createMoliTag(jsDomWindow);
        await adTag.configure(newEmptyConfig());
        await adTag.requestAds();
        const targeting = adTag.getPageTargeting();
        expect(targeting.labels).to.contain.oneOf(['example.com']);
      });

      it('should add top private domain as domain label from config', async () => {
        dom.reconfigure({
          url: 'https://example.com'
        });
        const adTag = createMoliTag(jsDomWindow);
        await adTag.configure({ ...newEmptyConfig(), domain: 'sub.example.com' });
        await adTag.requestAds();
        const targeting = adTag.getPageTargeting();
        expect(targeting.labels).to.contain.oneOf(['sub.example.com']);
      });
    });

    it('should never register modules if the state is not configurable or configured', async () => {
      const adTag = createMoliTag(jsDomWindow);
      const config = newEmptyConfig(defaultSlots);
      const logger = newNoopLogger();

      const configureSpy = sandbox.spy(fakeModule, 'configure__');
      const errorLogSpy = sandbox.spy(logger, 'error');

      adTag.setLogger(logger);
      await adTag.configure(config);
      await adTag.requestAds();

      adTag.registerModule(fakeModule);

      expect(configureSpy).to.have.not.been.called;
      expect(errorLogSpy).to.have.been.calledOnce;
      expect(errorLogSpy).to.have.been.calledOnceWithExactly(
        'Registering a module is only allowed within the ad tag before the ad tag is configured'
      );
    });
  });

  describe('refreshBucket()', () => {
    it('should refresh slots that belong to the same bucket', async () => {
      const slots: AdSlot[] = [
        { ...mkAdSlotInDOM(), behaviour: { loaded: 'manual', bucket: 'one' } },
        { ...mkAdSlotInDOM(), behaviour: { loaded: 'manual', bucket: 'two' } },
        { ...mkAdSlotInDOM(), behaviour: { loaded: 'manual', bucket: 'one' } }
      ];
      const adTag = createMoliTag(jsDomWindow);
      const refreshSpy = sandbox.spy(jsDomWindow.googletag.pubads(), 'refresh');

      await adTag.configure({ ...defaultConfig, slots: slots });

      await adTag.refreshBucket('one');
      await adTag.requestAds();
      // refresh after requestAds has been called
      expect(adTag.getState()).to.be.eq('finished');
      expect(refreshSpy).to.have.been.calledOnce;
      const domIds = (refreshSpy.firstCall.args[0] || []).map(slot => slot.getSlotElementId());
      expect(domIds).to.have.length(2);
      expect(domIds[0]).to.be.eq(slots[0].domId);
      expect(domIds[1]).to.be.eq(slots[2].domId);
    });

    it('should refresh slots that belong to the same device specific bucket bucket', async () => {
      const slots: AdSlot[] = [
        { ...mkAdSlotInDOM(), behaviour: { loaded: 'manual', bucket: { mobile: 'one' } } },
        { ...mkAdSlotInDOM(), behaviour: { loaded: 'manual', bucket: { mobile: 'two' } } },
        {
          ...mkAdSlotInDOM(),
          behaviour: { loaded: 'manual', bucket: { mobile: 'two', desktop: 'one' } }
        },
        {
          ...mkAdSlotInDOM(),
          behaviour: { loaded: 'manual', bucket: { mobile: 'one', desktop: 'one' } }
        }
      ];
      const adTag = createMoliTag(jsDomWindow);
      const refreshSpy = sandbox.spy(jsDomWindow.googletag.pubads(), 'refresh');

      await adTag.configure({ ...defaultConfig, slots: slots });

      await adTag.refreshBucket('one');
      await adTag.requestAds();
      // refresh after requestAds has been called
      expect(adTag.getState()).to.be.eq('finished');
      expect(refreshSpy).to.have.been.calledOnce;
      const domIds = (refreshSpy.firstCall.args[0] || []).map(slot => slot.getSlotElementId());
      expect(domIds).to.have.length(2);
      expect(domIds[0]).to.be.eq(slots[0].domId);
      expect(domIds[1]).to.be.eq(slots[3].domId);
    });

    it("should refresh no slots when the bucket doesn't exist", async () => {
      const slots: AdSlot[] = [
        { ...mkAdSlotInDOM(), behaviour: { loaded: 'manual', bucket: 'one' } }
      ];
      const adTag = createMoliTag(jsDomWindow);
      const refreshSpy = sandbox.spy(jsDomWindow.googletag.pubads(), 'refresh');

      await adTag.configure({
        ...defaultConfig,
        slots: slots
      });

      await adTag.refreshBucket('two');
      await adTag.requestAds();
      // refresh after requestAds has been called
      expect(adTag.getState()).to.be.eq('finished');
      expect(refreshSpy).to.have.not.been.called;
    });

    it('should refresh no slots when no buckets are set', async () => {
      const slots: AdSlot[] = [
        { ...mkAdSlotInDOM(), behaviour: { loaded: 'manual', bucket: undefined } }
      ];
      const adTag = createMoliTag(jsDomWindow);
      const refreshSpy = sandbox.spy(jsDomWindow.googletag.pubads(), 'refresh');

      await adTag.configure({
        ...defaultConfig,
        slots: slots
      });

      await adTag.refreshBucket('two');
      await adTag.requestAds();
      // refresh after requestAds has been called
      expect(adTag.getState()).to.be.eq('finished');
      expect(refreshSpy).to.have.not.been.called;
    });
  });

  describe('refreshAds()', () => {
    describe('server side application mode', () => {
      it('should batch slots until requestAds is called', async () => {
        // create all slots
        const slots: AdSlot[] = [
          { ...mkAdSlotInDOM(), behaviour: { loaded: 'manual' } },
          { ...mkAdSlotInDOM(), behaviour: { loaded: 'manual' } }
        ];

        const adTag = createMoliTag(jsDomWindow);

        const refreshSpy = sandbox.spy(jsDomWindow.googletag.pubads(), 'refresh');

        await adTag.refreshAdSlot(slots[0].domId);
        await adTag.configure({ ...defaultConfig, slots: slots });
        await adTag.refreshAdSlot(slots[1].domId);

        expect(adTag.getState()).to.be.eq('configured');
        const state1 = await adTag.requestAds();
        expect(state1.state).to.be.eq('finished');
        expect(refreshSpy).to.have.been.calledOnce;
        const domIds = refreshSpy.firstCall.args[0]!.map(slot => slot.getSlotElementId());
        expect(domIds).to.be.deep.eq(slots.map(slot => slot.domId));
      });

      it('should refresh ads after requestAds have been called', async () => {
        // create all slots
        const slots: AdSlot[] = [
          { ...mkAdSlotInDOM(), behaviour: { loaded: 'manual' } },
          { ...mkAdSlotInDOM(), behaviour: { loaded: 'manual' } }
        ];

        const adTag = createMoliTag(jsDomWindow);

        const refreshSpy = sandbox.spy(jsDomWindow.googletag.pubads(), 'refresh');

        await adTag.refreshAdSlot(slots[0].domId);
        await adTag.configure({ ...defaultConfig, slots: slots });

        expect(adTag.getState()).to.be.eq('configured');
        await adTag.requestAds();
        await adTag.refreshAdSlot(slots[1].domId);
        expect(adTag.getState()).to.be.eq('finished');
        const firstCallDomIds = refreshSpy.firstCall.args[0]!.map(slot => slot.getSlotElementId());
        expect(firstCallDomIds).to.have.length(1);

        expect(firstCallDomIds[0]).to.be.eq(slots[0].domId);
        // refreshAds call after requestAds
        const secondCallDomIds = refreshSpy.secondCall.args[0]!.map(slot =>
          slot.getSlotElementId()
        );

        expect(secondCallDomIds).to.have.length(1);
        expect(secondCallDomIds[0]).to.be.eq(slots[1].domId);

        expect(refreshSpy).to.have.been.calledTwice;
      });
    });

    describe('single page application mode (spa)', () => {
      const spa: spa.SinglePageAppConfig = { enabled: true, validateLocation: 'href' };

      it('should batch refresh calls before requestAds() is called', async () => {
        // create all slots
        const slots: AdSlot[] = [
          { ...mkAdSlotInDOM(), behaviour: { loaded: 'manual' } },
          { ...mkAdSlotInDOM(), behaviour: { loaded: 'manual' } },
          { ...mkAdSlotInDOM(), behaviour: { loaded: 'manual' } }
        ];

        const adTag = createMoliTag(jsDomWindow);

        const refreshSpy = sandbox.spy(jsDomWindow.googletag.pubads(), 'refresh');

        // intentionally not awaiting the refresh calls
        adTag.refreshAdSlot(slots[0].domId);
        adTag.refreshAdSlot(slots[1].domId);
        adTag.configure({ ...defaultConfig, slots: slots, spa: spa });
        adTag.refreshAdSlot(slots[2].domId);

        expect(adTag.getState()).to.be.eq('configured');
        const state = await adTag.requestAds();
        expect(state.state).to.be.eq('spa-finished');
        const spaState: ISinglePageApp = state as ISinglePageApp;
        expect(spaState.config).to.be.ok;
        expect(spaState.runtimeConfig.refreshSlots).to.be.empty;
        expect(refreshSpy).to.have.been.calledOnce;
        const domIds = refreshSpy.firstCall.args[0]!.map(slot => slot.getSlotElementId());
        expect(domIds).to.be.deep.eq(slots.map(slot => slot.domId));
      });

      it('should call refresh after refreshAds is being called', async () => {
        // create all slots
        const slots: AdSlot[] = [
          { ...mkAdSlotInDOM(), behaviour: { loaded: 'manual' } },
          { ...mkAdSlotInDOM(), behaviour: { loaded: 'manual' } }
        ];

        const adTag = createMoliTag(jsDomWindow);

        const refreshSpy = sandbox.spy(jsDomWindow.googletag.pubads(), 'refresh');

        await adTag.configure({ ...defaultConfig, slots: slots, spa: spa });
        await adTag.refreshAdSlot(slots[0].domId);

        expect(adTag.getState()).to.be.eq('configured');
        const requestAdsState = await adTag.requestAds();
        expect(requestAdsState.state).to.be.eq('spa-finished');

        await adTag.refreshAdSlot(slots[1].domId);

        const spaState: ISinglePageApp = requestAdsState as ISinglePageApp;
        expect(spaState.config).to.be.ok;
        expect(spaState.runtimeConfig.refreshSlots).to.be.empty;
        expect(refreshSpy).to.have.been.calledTwice;
        const domIds = refreshSpy.firstCall.args[0]!.map(slot => slot.getSlotElementId());
        expect(domIds).to.have.length(1);
        expect(domIds[0]).to.be.eq(slots[0].domId);
      });

      it('should queue refreshAds calls if a navigation changed happened and no requestAds() call has happened yet', async () => {
        dom.reconfigure({
          url: 'https://localhost/page-one'
        });

        // create all slots
        const slots: AdSlot[] = [{ ...mkAdSlotInDOM(), behaviour: { loaded: 'manual' } }];

        const adTag = createMoliTag(jsDomWindow);
        const refreshSpy = sandbox.spy(jsDomWindow.googletag.pubads(), 'refresh');

        await adTag.configure({ ...defaultConfig, slots: slots, spa: spa });

        expect(adTag.getState()).to.be.eq('configured');

        // we must set the state to 'spa-finished' here
        const requestAdsState = await adTag.requestAds();
        // navigation change
        dom.reconfigure({
          url: 'https://localhost/page-two'
        });
        const refreshAdSlotResponse = await adTag.refreshAdSlot(slots[0].domId);
        expect(refreshAdSlotResponse).to.be.eq('queued');

        expect(requestAdsState.state).to.be.eq('spa-finished');
        const spaState: ISinglePageApp = requestAdsState as ISinglePageApp;
        expect(spaState.config).to.be.ok;
        expect(spaState.nextRuntimeConfig.refreshSlots).to.have.length(1);

        expect(refreshSpy).to.have.not.been.called;
        expect(spaState.nextRuntimeConfig.refreshSlots).to.deep.contain({ domId: slots[0].domId });

        // the queue calls should now be executed
        const requestAdsState2 = await adTag.requestAds();
        expect(requestAdsState2.state).to.be.eq('spa-finished');
        expect(refreshSpy).to.have.been.calledOnce;
      });

      it('should call refreshAds calls if a navigation changed happened and no requestAds() call has happened yet, but validationLocation is set to path', async () => {
        dom.reconfigure({
          url: 'https://localhost/page-one'
        });

        // create all slots
        const slots: AdSlot[] = [{ ...mkAdSlotInDOM(), behaviour: { loaded: 'manual' } }];

        const adTag = createMoliTag(jsDomWindow);
        const refreshSpy = sandbox.spy(jsDomWindow.googletag.pubads(), 'refresh');

        await adTag.configure({
          ...defaultConfig,
          slots: slots,
          spa: { enabled: true, validateLocation: 'path' }
        });

        expect(adTag.getState()).to.be.eq('configured');

        // we must set the state to 'spa-finished' here
        const requestAdsState = await adTag.requestAds();
        expect(requestAdsState.state).to.be.eq('spa-finished');

        // navigation change
        dom.reconfigure({
          url: 'https://localhost/page-one?filter=1'
        });
        const refreshAdSlotResponse = await adTag.refreshAdSlot(slots[0].domId);
        expect(refreshAdSlotResponse).to.be.eq('refreshed');

        expect(requestAdsState.state).to.be.eq('spa-finished');
        const spaState: ISinglePageApp = requestAdsState as ISinglePageApp;
        expect(spaState.config).to.be.ok;
        expect(spaState.runtimeConfig.refreshSlots).to.have.length(0);

        expect(refreshSpy).to.have.been.calledOnce;
      });
    });

    describe('queued calls keep their options', () => {
      const manualSlotDomId = 'manual-slot';
      const backfillSlotDomId = 'backfill-slot';
      const bucketSlotDomId = 'bucket-slot';
      const bucketBackfillSlotDomId = 'bucket-backfill-slot';
      const allSizes: AdSlot['sizes'] = [
        [300, 250],
        [728, 90]
      ];
      const sizesOverride: AdSlot['sizes'] = [[300, 250]];

      const mkSlot = (domId: string, behaviour: AdSlot['behaviour']): AdSlot => {
        const div = jsDomWindow.document.createElement('div');
        div.id = domId;
        jsDomWindow.document.body.appendChild(div);
        return {
          domId,
          adUnitPath: `/123/${domId}`,
          sizes: allSizes,
          position: 'in-page',
          sizeConfig: [],
          behaviour
        };
      };

      // refreshes triggered at the end of a requestAds cycle are not awaited by the cycle itself
      const tick = (): Promise<unknown> => new Promise(resolve => setTimeout(resolve, 0));

      type QueueingState =
        | 'configurable'
        | 'configured'
        | 'spa-requestAds (first cycle)'
        | 'spa-requestAds (later cycle)'
        | 'spa-finished (navigated)';

      /** states whose queue is loaded by the first ad request, the others are flushed afterwards */
      const isFirstAdRequest = (queueingState: QueueingState): boolean =>
        queueingState === 'configurable' ||
        queueingState === 'configured' ||
        queueingState === 'spa-finished (navigated)';

      type PipelineRun = { slots: AdSlot[]; options?: IAdPipelineRunOptions };

      /**
       * Makes the given refresh call in the given queueing state, drives the ad tag through the
       * requestAds() cycle that loads the queue and returns every ad pipeline run.
       */
      const queueAndRequestAds = async (
        queueingState: QueueingState,
        bucketsEnabled: boolean,
        refreshCall: (adTag: MoliTag) => Promise<'queued' | 'refreshed'>
      ): Promise<{ adTag: MoliTag; runs: PipelineRun[] }> => {
        const runSpy = sandbox.spy(AdPipeline.prototype, 'run');
        const slots = [
          mkSlot(manualSlotDomId, { loaded: 'manual' }),
          mkSlot(backfillSlotDomId, { loaded: 'backfill' }),
          mkSlot(bucketSlotDomId, { loaded: 'manual', bucket: 'bucket1' }),
          mkSlot(bucketBackfillSlotDomId, { loaded: 'backfill', bucket: 'bucket1' })
        ];
        const isSpa = queueingState.startsWith('spa-');
        const config: MoliConfig = {
          ...defaultConfig,
          slots,
          buckets: { enabled: bucketsEnabled },
          spa: isSpa ? { enabled: true, validateLocation: 'href' } : undefined
        };
        const adTag = createMoliTag(jsDomWindow);

        switch (queueingState) {
          case 'configurable':
            expect(await refreshCall(adTag)).to.be.eq('queued');
            await adTag.configure(config);
            await adTag.requestAds();
            break;
          case 'configured':
            await adTag.configure(config);
            expect(await refreshCall(adTag)).to.be.eq('queued');
            await adTag.requestAds();
            break;
          case 'spa-requestAds (first cycle)': {
            await adTag.configure(config);
            const requestAds = adTag.requestAds();
            expect(adTag.getState()).to.be.eq('spa-requestAds');
            expect(await refreshCall(adTag)).to.be.eq('queued');
            await requestAds;
            break;
          }
          case 'spa-requestAds (later cycle)': {
            await adTag.configure(config);
            await adTag.requestAds();
            dom.reconfigure({ url: 'http://localhost/page-2' });
            const requestAds = adTag.requestAds();
            expect(adTag.getState()).to.be.eq('spa-requestAds');
            expect(await refreshCall(adTag)).to.be.eq('queued');
            await requestAds;
            break;
          }
          case 'spa-finished (navigated)':
            await adTag.configure(config);
            await adTag.requestAds();
            dom.reconfigure({ url: 'http://localhost/page-2' });
            expect(await refreshCall(adTag)).to.be.eq('queued');
            await adTag.requestAds();
            break;
        }
        await tick();

        const runs = runSpy
          .getCalls()
          .map(call => ({ slots: call.args[0], options: call.args[4] }));
        return { adTag, runs };
      };

      const runsLoading = (runs: PipelineRun[], domId: string): PipelineRun[] =>
        runs.filter(run => run.slots.some(slot => slot.domId === domId));

      const queueingStates: QueueingState[] = [
        'configurable',
        'configured',
        'spa-requestAds (first cycle)',
        'spa-requestAds (later cycle)',
        'spa-finished (navigated)'
      ];

      type Api = {
        name: 'refreshAdSlot' | 'refreshBucket';
        bucketsEnabled: boolean;
        /** the manual slot the call loads */
        manualSlot: string;
        /** the backfill slot the call loads with `loaded: 'backfill'` */
        backfillSlot: string;
        /** refreshes the manual or the backfill slot - a bucket call refreshes both */
        call: (
          adTag: MoliTag,
          slot: 'manual' | 'backfill',
          options: MoliRuntime.RefreshAdSlotsOptions
        ) => Promise<'queued' | 'refreshed'>;
      };

      const apis: Api[] = [
        {
          name: 'refreshAdSlot',
          bucketsEnabled: false,
          manualSlot: manualSlotDomId,
          backfillSlot: backfillSlotDomId,
          call: (adTag, slot, options) =>
            adTag.refreshAdSlot(slot === 'manual' ? manualSlotDomId : backfillSlotDomId, options)
        },
        {
          name: 'refreshBucket',
          bucketsEnabled: true,
          manualSlot: bucketSlotDomId,
          backfillSlot: bucketBackfillSlotDomId,
          call: (adTag, _slot, options) => adTag.refreshBucket('bucket1', options)
        }
      ];

      apis.forEach(api => {
        describe(api.name, () => {
          queueingStates.forEach(queueingState => {
            describe(`queued in state ${queueingState}`, () => {
              it('should load the slot with the sizesOverride, without changing the config', async () => {
                const { adTag, runs } = await queueAndRequestAds(
                  queueingState,
                  api.bucketsEnabled,
                  adTag => api.call(adTag, 'manual', { sizesOverride })
                );

                const loadedSlots = runs
                  .flatMap(run => run.slots)
                  .filter(slot => slot.domId === api.manualSlot);
                expect(loadedSlots).to.have.length(1);
                expect(loadedSlots[0].sizes).to.be.deep.eq(sizesOverride);
                const configSlot = adTag
                  .getConfig()
                  ?.slots.find(slot => slot.domId === api.manualSlot);
                expect(configSlot?.sizes).to.be.deep.eq(allSizes);
              });

              it('should run the slot as its own refresh with the delay option', async () => {
                const delay = { timeoutMs: 1000 };
                const { runs } = await queueAndRequestAds(
                  queueingState,
                  api.bucketsEnabled,
                  adTag => api.call(adTag, 'manual', { delay })
                );

                const runsWithSlot = runsLoading(runs, api.manualSlot);
                expect(runsWithSlot).to.have.length(1);
                expect(runsWithSlot[0].options?.options?.delay).to.be.deep.eq(delay);
              });

              const loadsBackfill = !isFirstAdRequest(queueingState);
              it(`should ${loadsBackfill ? '' : 'not '}load a backfill slot with loaded: 'backfill'`, async () => {
                const { runs } = await queueAndRequestAds(
                  queueingState,
                  api.bucketsEnabled,
                  adTag => api.call(adTag, 'backfill', { loaded: 'backfill' })
                );

                // the first ad request only loads manual slots
                expect(runsLoading(runs, api.backfillSlot)).to.have.length(loadsBackfill ? 1 : 0);
              });
            });
          });
        });
      });

      describe('runtime config queue', () => {
        it('should hold the domId and options of every refreshAdSlot call', async () => {
          const adTag = createMoliTag(jsDomWindow);
          await adTag.refreshAdSlot(['a', 'b'], { sizesOverride });
          await adTag.refreshAdSlot('c');
          expect(adTag.getRuntimeConfig().refreshSlots).to.be.deep.eq([
            { domId: 'a', options: { sizesOverride } },
            { domId: 'b', options: { sizesOverride } },
            { domId: 'c' }
          ]);
        });

        it('should let the last call for the same domId win entirely', async () => {
          const adTag = createMoliTag(jsDomWindow);
          await adTag.refreshAdSlot('a', { sizesOverride });
          await adTag.refreshAdSlot('b');
          await adTag.refreshAdSlot('a', { delay: {} });
          expect(adTag.getRuntimeConfig().refreshSlots).to.be.deep.eq([
            { domId: 'b' },
            { domId: 'a', options: { delay: {} } }
          ]);
        });

        it('should load the slot with the options of the last call for the same domId', async () => {
          const { runs } = await queueAndRequestAds('configured', false, async adTag => {
            await adTag.refreshAdSlot(manualSlotDomId, { sizesOverride });
            return adTag.refreshAdSlot(manualSlotDomId);
          });

          const runsWithSlot = runsLoading(runs, manualSlotDomId);
          expect(runsWithSlot).to.have.length(1);
          const slot = runsWithSlot[0].slots.find(slot => slot.domId === manualSlotDomId);
          expect(slot?.sizes).to.be.deep.eq(allSizes);
        });
      });
    });

    describe('Refresh Targeting', () => {
      const manualSlotDomId = 'rt-manual-slot';
      const bucketSlotDomId = 'rt-bucket-slot';
      const configuredInfiniteSlotDomId = 'rt-infinite-slot';
      const artificialInfiniteSlotDomId = 'rt-infinite-slot-1';
      const targeting = { passback: 'true', passbackOrigin: 'inlineAI' };

      const appendDiv = (domId: string): void => {
        const div = jsDomWindow.document.createElement('div');
        div.id = domId;
        jsDomWindow.document.body.appendChild(div);
      };

      const mkSlot = (domId: string, behaviour: AdSlot['behaviour']): AdSlot => {
        appendDiv(domId);
        return {
          domId,
          adUnitPath: `/123/${domId}`,
          sizes: [],
          position: 'in-page',
          sizeConfig: [],
          behaviour
        };
      };

      // refreshes triggered at the end of a requestAds cycle are not awaited by the cycle itself
      const tick = (): Promise<unknown> => new Promise(resolve => setTimeout(resolve, 0));

      /** an ad request sent to GAM: the slot and its slot targeting at the time of the request */
      type GamRequest = { domId: string; targeting: Record<string, string[]> };

      /**
       * Lets the googletag stub keep its defined slots, like gpt.js does, and records the slot
       * targeting of every slot at the time it is refreshed.
       */
      const recordGamRequests = (): GamRequest[] => {
        const requests: GamRequest[] = [];
        let gptSlots: googletag.IAdSlot[] = [];
        const { googletag } = jsDomWindow;
        sandbox.stub(googletag, 'defineSlot').callsFake((adUnitPath, _sizes, domId) => {
          const gptSlot = googleAdSlotStub(adUnitPath, domId as string);
          gptSlots.push(gptSlot);
          return gptSlot;
        });
        sandbox.stub(googletag, 'destroySlots').callsFake(slots => {
          gptSlots = slots ? gptSlots.filter(gptSlot => !slots.includes(gptSlot)) : [];
          return true;
        });
        sandbox.stub(googletag.pubads(), 'getSlots').callsFake(() => gptSlots);
        sandbox.stub(googletag.pubads(), 'refresh').callsFake(slots =>
          slots?.forEach(gptSlot =>
            requests.push({
              domId: gptSlot.getSlotElementId(),
              targeting: Object.fromEntries(
                gptSlot.getTargetingKeys().map(key => [key, gptSlot.getTargeting(key)])
              )
            })
          )
        );
        return requests;
      };

      const requestsOf = (requests: GamRequest[], domId: string): GamRequest[] =>
        requests.filter(request => request.domId === domId);

      const slotConfig = (configuredTargeting?: Record<string, string>): AdSlot[] => {
        const gpt = configuredTargeting ? { gpt: { targeting: configuredTargeting } } : {};
        const slots = [
          { ...mkSlot(manualSlotDomId, { loaded: 'manual' }), ...gpt },
          { ...mkSlot(bucketSlotDomId, { loaded: 'manual', bucket: 'bucket1' }), ...gpt },
          { ...mkSlot(configuredInfiniteSlotDomId, { loaded: 'infinite' }), ...gpt }
        ];
        // the artificial infinite slot only exists in the DOM
        appendDiv(artificialInfiniteSlotDomId);
        return slots;
      };

      type Api = {
        name: 'refreshAdSlot' | 'refreshInfiniteAdSlot' | 'refreshBucket';
        bucketsEnabled: boolean;
        /** the domId of the slot the call loads */
        loadedDomId: string;
        call: (
          adTag: MoliTag,
          targeting?: MoliRuntime.RefreshTargeting
        ) => Promise<'queued' | 'refreshed'>;
      };

      const apis: Api[] = [
        {
          name: 'refreshAdSlot',
          bucketsEnabled: false,
          loadedDomId: manualSlotDomId,
          call: (adTag, targeting) =>
            adTag.refreshAdSlot(manualSlotDomId, targeting ? { targeting } : undefined)
        },
        {
          name: 'refreshInfiniteAdSlot',
          bucketsEnabled: false,
          loadedDomId: artificialInfiniteSlotDomId,
          call: (adTag, targeting) =>
            adTag.refreshInfiniteAdSlot(
              artificialInfiniteSlotDomId,
              configuredInfiniteSlotDomId,
              targeting ? { targeting } : undefined
            )
        },
        {
          name: 'refreshBucket',
          bucketsEnabled: true,
          loadedDomId: bucketSlotDomId,
          call: (adTag, targeting) =>
            adTag.refreshBucket('bucket1', targeting ? { targeting } : undefined)
        }
      ];

      type CallState =
        | 'configurable'
        | 'configured'
        | 'finished'
        | 'spa-requestAds (first cycle)'
        | 'spa-requestAds (later cycle)'
        | 'spa-finished (same page)'
        | 'spa-finished (navigated)';

      const callStates: CallState[] = [
        'configurable',
        'configured',
        'finished',
        'spa-requestAds (first cycle)',
        'spa-requestAds (later cycle)',
        'spa-finished (same page)',
        'spa-finished (navigated)'
      ];

      /**
       * Makes the refresh call in the given state and drives the ad tag through the requestAds()
       * cycle that loads it.
       */
      const callInState = async (
        callState: CallState,
        api: Api,
        call: (adTag: MoliTag) => Promise<'queued' | 'refreshed'>
      ): Promise<MoliTag> => {
        const isSpa = callState.startsWith('spa-');
        dom.reconfigure({ url: 'http://localhost/page-1' });
        const config: MoliConfig = {
          ...defaultConfig,
          slots: slotConfig(),
          buckets: { enabled: api.bucketsEnabled },
          spa: isSpa ? { enabled: true, validateLocation: 'href' } : undefined
        };
        const adTag = createMoliTag(jsDomWindow);
        switch (callState) {
          case 'configurable':
            await call(adTag);
            await adTag.configure(config);
            await adTag.requestAds();
            break;
          case 'configured':
            await adTag.configure(config);
            await call(adTag);
            await adTag.requestAds();
            break;
          case 'finished':
          case 'spa-finished (same page)':
            await adTag.configure(config);
            await adTag.requestAds();
            await call(adTag);
            break;
          case 'spa-requestAds (first cycle)': {
            await adTag.configure(config);
            const requestAds = adTag.requestAds();
            await call(adTag);
            await requestAds;
            break;
          }
          case 'spa-requestAds (later cycle)': {
            await adTag.configure(config);
            await adTag.requestAds();
            dom.reconfigure({ url: 'http://localhost/page-2' });
            const requestAds = adTag.requestAds();
            await call(adTag);
            await requestAds;
            break;
          }
          case 'spa-finished (navigated)':
            await adTag.configure(config);
            await adTag.requestAds();
            dom.reconfigure({ url: 'http://localhost/page-2' });
            await call(adTag);
            await adTag.requestAds();
            break;
        }
        await tick();
        return adTag;
      };

      apis.forEach(api => {
        describe(api.name, () => {
          callStates.forEach(callState => {
            it(`should send the targeting to GAM with the ad request when called in state ${callState}`, async () => {
              const requests = recordGamRequests();
              const adTag = await callInState(callState, api, adTag => api.call(adTag, targeting));

              const slotRequests = requestsOf(requests, api.loadedDomId);
              expect(slotRequests).to.have.length(1);
              expect(slotRequests[0].targeting).to.deep.include({
                passback: ['true'],
                passbackOrigin: ['inlineAI']
              });
              // config slots are never changed
              adTag.getConfig()?.slots.forEach(slot => expect(slot.gpt).to.be.undefined);
            });
          });

          it('should clear the targeting on the next refresh of the slot', async () => {
            const requests = recordGamRequests();
            const adTag = await callInState('finished', api, adTag => api.call(adTag, targeting));
            await api.call(adTag);

            const slotRequests = requestsOf(requests, api.loadedDomId);
            expect(slotRequests).to.have.length(2);
            expect(slotRequests[1].targeting).to.not.have.any.keys('passback', 'passbackOrigin');
          });

          it('should keep the keys that the next refresh call sets again', async () => {
            const requests = recordGamRequests();
            const adTag = await callInState('finished', api, adTag => api.call(adTag, targeting));
            await api.call(adTag, { passback: 'true', foo: 'bar' });

            const slotRequests = requestsOf(requests, api.loadedDomId);
            expect(slotRequests).to.have.length(2);
            expect(slotRequests[1].targeting).to.deep.include({
              passback: ['true'],
              foo: ['bar']
            });
            expect(slotRequests[1].targeting).to.not.have.any.keys('passbackOrigin');
          });
        });
      });

      it('should send the targeting of the call to GAM only for the slots of the call', async () => {
        const requests = recordGamRequests();
        const otherSlot = mkSlot('rt-other-manual-slot', { loaded: 'manual' });
        const adTag = createMoliTag(jsDomWindow);
        await adTag.configure({ ...defaultConfig, slots: [...slotConfig(), otherSlot] });
        await adTag.refreshAdSlot(manualSlotDomId, { targeting });
        await adTag.refreshAdSlot(otherSlot.domId);
        await adTag.requestAds();

        // both queued slots are requested with one GAM request
        expect(requests.map(request => request.domId)).to.have.members([
          manualSlotDomId,
          otherSlot.domId
        ]);
        expect(requestsOf(requests, otherSlot.domId)[0].targeting).to.not.have.any.keys(
          'passback',
          'passbackOrigin'
        );
      });

      it('should let the refresh call win over the slot config targeting per key', async () => {
        const requests = recordGamRequests();
        const adTag = createMoliTag(jsDomWindow);
        await adTag.configure({
          ...defaultConfig,
          slots: slotConfig({ passback: 'false', position: 'top' })
        });
        await adTag.requestAds();
        await adTag.refreshAdSlot(manualSlotDomId, { targeting: { passback: 'true' } });
        await adTag.refreshAdSlot(manualSlotDomId);

        const [refreshed, next] = requestsOf(requests, manualSlotDomId);
        expect(refreshed.targeting).to.deep.include({ passback: ['true'], position: ['top'] });
        // the slot config targeting applies again on the next ad request
        expect(next.targeting).to.deep.include({ passback: ['false'], position: ['top'] });
        expect(adTag.getConfig()?.slots[0].gpt?.targeting).to.be.deep.eq({
          passback: 'false',
          position: 'top'
        });
      });

      it('should set the targeting on the slot, which overrides page key-values in GAM', async () => {
        const requests = recordGamRequests();
        const adTag = createMoliTag(jsDomWindow);
        await adTag.configure({ ...defaultConfig, slots: slotConfig() });
        adTag.setTargeting('passbackOrigin', 'page');
        await adTag.requestAds();
        await adTag.refreshAdSlot(manualSlotDomId, { targeting });

        expect(requestsOf(requests, manualSlotDomId)[0].targeting).to.deep.include({
          passbackOrigin: ['inlineAI']
        });
      });

      it('should let the last queued call for the same domId win entirely, without merging the targeting', async () => {
        const requests = recordGamRequests();
        const adTag = createMoliTag(jsDomWindow);
        await adTag.refreshAdSlot(manualSlotDomId, { targeting });
        await adTag.refreshAdSlot(manualSlotDomId, { targeting: { foo: 'bar' } });
        await adTag.configure({ ...defaultConfig, slots: slotConfig() });
        await adTag.requestAds();

        const slotRequests = requestsOf(requests, manualSlotDomId);
        expect(slotRequests).to.have.length(1);
        expect(slotRequests[0].targeting).to.deep.include({ foo: ['bar'] });
        expect(slotRequests[0].targeting).to.not.have.any.keys('passback', 'passbackOrigin');
      });

      describe('bridge passback', () => {
        const passback = (domId: string): void => {
          jsDomWindow.dispatchEvent(
            new dom.window.MessageEvent('message', {
              data: JSON.stringify({
                event: 'h5.adunit.passback',
                domId,
                passbackOrigin: 'creative'
              })
            })
          );
        };

        const configureWithBridge = async (): Promise<MoliTag> => {
          const adTag = createMoliTag(jsDomWindow);
          await adTag.configure({
            ...defaultConfig,
            slots: slotConfig(),
            bridge: { enabled: true }
          });
          await adTag.requestAds();
          return adTag;
        };

        it('should keep the targeting for a bridge passback on the same render', async () => {
          const requests = recordGamRequests();
          const adTag = await configureWithBridge();
          await adTag.refreshAdSlot(manualSlotDomId, { targeting: { foo: 'bar' } });
          passback(manualSlotDomId);

          const [refreshed, passedBack] = requestsOf(requests, manualSlotDomId);
          expect(refreshed.targeting).to.deep.include({ foo: ['bar'] });
          expect(passedBack.targeting).to.deep.include({
            foo: ['bar'],
            passback: ['true'],
            passbackOrigin: ['creative']
          });
        });

        it('should block a bridge passback after a refresh call that set passback=true', async () => {
          const requests = recordGamRequests();
          const adTag = await configureWithBridge();
          await adTag.refreshAdSlot(manualSlotDomId, { targeting });
          passback(manualSlotDomId);

          expect(requestsOf(requests, manualSlotDomId)).to.have.length(1);
        });
      });
    });

    describe('calls made while a single page application is requesting ads', () => {
      const manualSlotDomId = 'spa-manual-slot';
      const bucketSlotDomId = 'spa-bucket-slot';
      const configuredInfiniteSlotDomId = 'spa-infinite-slot';
      const artificialInfiniteSlotDomId = 'spa-infinite-slot-1';

      const appendDiv = (domId: string): void => {
        const div = jsDomWindow.document.createElement('div');
        div.id = domId;
        jsDomWindow.document.body.appendChild(div);
      };

      const mkSlot = (domId: string, behaviour: AdSlot['behaviour']): AdSlot => {
        appendDiv(domId);
        return {
          domId,
          adUnitPath: `/123/${domId}`,
          sizes: [],
          position: 'in-page',
          sizeConfig: [],
          behaviour
        };
      };

      // refreshes triggered at the end of a requestAds cycle are not awaited by the cycle itself
      const tick = (): Promise<unknown> => new Promise(resolve => setTimeout(resolve, 0));

      type Api = {
        name: 'refreshAdSlot' | 'refreshInfiniteAdSlot' | 'refreshBucket';
        bucketsEnabled: boolean;
        /** the domId of the slot the call loads */
        loadedDomId: string;
        call: (adTag: MoliTag) => Promise<'queued' | 'refreshed'>;
      };

      const apis: Api[] = [
        {
          name: 'refreshAdSlot',
          bucketsEnabled: false,
          loadedDomId: manualSlotDomId,
          call: adTag => adTag.refreshAdSlot(manualSlotDomId)
        },
        {
          name: 'refreshInfiniteAdSlot',
          bucketsEnabled: false,
          loadedDomId: artificialInfiniteSlotDomId,
          call: adTag =>
            adTag.refreshInfiniteAdSlot(artificialInfiniteSlotDomId, configuredInfiniteSlotDomId)
        },
        {
          name: 'refreshBucket',
          bucketsEnabled: true,
          loadedDomId: bucketSlotDomId,
          call: adTag => adTag.refreshBucket('bucket1')
        }
      ];

      type Cycle = 'first' | 'later';

      /** what the user does after requestAds() was called and before the refresh call */
      type Navigation = 'none' | 'navigated' | 'navigated and requestAds() called again';

      /**
       * Makes the call while the given SPA cycle is requesting ads, after the given navigation.
       * Waits for all running requestAds() calls, then navigates and calls requestAds() for the
       * following page. Returns how often the slot was loaded before and on the following page.
       */
      const callDuringSpaRequestAds = async (
        api: Api,
        cycle: Cycle,
        navigation: Navigation
      ): Promise<{
        loadsBeforeFollowingPage: number;
        loadsOnFollowingPage: number;
        followingPageState: string;
      }> => {
        const runSpy = sandbox.spy(AdPipeline.prototype, 'run');
        const countLoads = (): number =>
          runSpy
            .getCalls()
            .filter(call => call.args[0].some(slot => slot.domId === api.loadedDomId)).length;

        const slots = [
          mkSlot(manualSlotDomId, { loaded: 'manual' }),
          mkSlot(bucketSlotDomId, { loaded: 'manual', bucket: 'bucket1' }),
          mkSlot(configuredInfiniteSlotDomId, { loaded: 'infinite' })
        ];
        // the artificial infinite slot only exists in the DOM
        appendDiv(artificialInfiniteSlotDomId);

        dom.reconfigure({ url: 'http://localhost/page-1' });
        const adTag = createMoliTag(jsDomWindow);
        await adTag.configure({
          ...defaultConfig,
          slots,
          buckets: { enabled: api.bucketsEnabled },
          spa: { enabled: true, validateLocation: 'href' }
        });

        if (cycle === 'later') {
          await adTag.requestAds();
          expect(adTag.getState()).to.be.eq('spa-finished');
          dom.reconfigure({ url: 'http://localhost/page-2' });
        }

        const runningRequestAds = [adTag.requestAds()];
        expect(adTag.getState()).to.be.eq('spa-requestAds');
        if (navigation !== 'none') {
          dom.reconfigure({ url: 'http://localhost/next-page' });
        }
        if (navigation === 'navigated and requestAds() called again') {
          runningRequestAds.push(adTag.requestAds());
        }
        expect(await api.call(adTag)).to.be.eq('queued');
        await Promise.all(runningRequestAds);
        await tick();
        const loadsBeforeFollowingPage = countLoads();

        dom.reconfigure({
          url:
            navigation === 'navigated'
              ? // the user is already on the next page, requestAds() has not been called for it yet
                'http://localhost/next-page'
              : 'http://localhost/following-page'
        });
        const followingPage = await adTag.requestAds();
        await tick();

        return {
          loadsBeforeFollowingPage,
          loadsOnFollowingPage: countLoads() - loadsBeforeFollowingPage,
          followingPageState: followingPage.state
        };
      };

      const cycles: Cycle[] = ['first', 'later'];

      /** the navigation and how often the slot is loaded before and on the following page */
      const cases: { navigation: Navigation; title: string; before: number; following: number }[] =
        [
          {
            navigation: 'none',
            title: 'should load the slot in the current cycle if the user did not navigate',
            before: 1,
            following: 0
          },
          {
            navigation: 'navigated',
            title: 'should load the slot in the next cycle if the user navigated before the call',
            before: 0,
            following: 1
          },
          {
            navigation: 'navigated and requestAds() called again',
            title:
              'should load the slot once in the cycle of the next page if requestAds() was already called for it',
            before: 1,
            following: 0
          }
        ];

      apis.forEach(api => {
        describe(api.name, () => {
          cycles.forEach(cycle => {
            describe(`on the ${cycle} SPA cycle`, () => {
              cases.forEach(({ navigation, title, before, following }) => {
                it(title, async () => {
                  const result = await callDuringSpaRequestAds(api, cycle, navigation);

                  expect(result.loadsBeforeFollowingPage).to.be.eq(before);
                  expect(result.followingPageState).to.be.eq('spa-finished');
                  expect(result.loadsOnFollowingPage).to.be.eq(following);
                });
              });
            });
          });
        });
      });

      it('should reject a second requestAds() call for the same page during a later SPA cycle and still load the calls of the cycle', async () => {
        const runSpy = sandbox.spy(AdPipeline.prototype, 'run');
        const slots = [mkSlot(manualSlotDomId, { loaded: 'manual' })];
        dom.reconfigure({ url: 'http://localhost/page-1' });
        const adTag = createMoliTag(jsDomWindow);
        await adTag.configure({
          ...defaultConfig,
          slots,
          spa: { enabled: true, validateLocation: 'href' }
        });
        await adTag.requestAds();
        dom.reconfigure({ url: 'http://localhost/page-2' });

        const requestAds = adTag.requestAds();
        expect(await adTag.refreshAdSlot(manualSlotDomId)).to.be.eq('queued');
        await expect(adTag.requestAds()).to.be.rejectedWith(
          'You are trying to refresh ads on the same page'
        );
        expect((await requestAds).state).to.be.eq('spa-finished');
        await tick();

        const loads = runSpy
          .getCalls()
          .filter(call => call.args[0].some(slot => slot.domId === manualSlotDomId));
        expect(loads).to.have.length(1);
      });

      describe('overlapping requestAds() cycles', () => {
        /**
         * Holds back the ad pipeline run of the n-th requestAds() call (counted from 1) until the
         * returned release function is called. The run of a requestAds() call starts synchronously
         * after its beforeRequestAds event.
         */
        const holdBackRequestAds = (adTag: MoliTag, nth: number): (() => void) => {
          let requestAdsCalls = 0;
          let isHeldBack = false;
          adTag.addEventListener('beforeRequestAds', () => {
            requestAdsCalls = requestAdsCalls + 1;
          });
          let release: () => void = () => undefined;
          const released = new Promise<void>(resolve => (release = resolve));
          const run = AdPipeline.prototype.run;
          sandbox.stub(AdPipeline.prototype, 'run').callsFake(function (
            this: AdPipeline,
            ...args: Parameters<AdPipeline['run']>
          ) {
            if (requestAdsCalls === nth && !isHeldBack) {
              isHeldBack = true;
              return released.then(() => run.apply(this, args));
            }
            return run.apply(this, args);
          });
          return release;
        };

        const configure = async (): Promise<MoliTag> => {
          dom.reconfigure({ url: 'http://localhost/page-1' });
          const adTag = createMoliTag(jsDomWindow);
          await adTag.configure({
            ...defaultConfig,
            slots: [mkSlot(manualSlotDomId, { loaded: 'manual' })],
            spa: { enabled: true, validateLocation: 'href' }
          });
          return adTag;
        };

        it('should not finish the cycle of the next page when the first cycle finishes before it', async () => {
          const adTag = await configure();
          const release = holdBackRequestAds(adTag, 2);

          const firstCycle = adTag.requestAds();
          dom.reconfigure({ url: 'http://localhost/page-2' });
          const nextCycle = adTag.requestAds();
          expect(await adTag.refreshAdSlot(manualSlotDomId)).to.be.eq('queued');
          await firstCycle;
          await tick();

          // the next cycle is still requesting ads, so calls are still queued for it
          expect(adTag.getState()).to.be.eq('spa-requestAds');

          release();
          expect((await nextCycle).state).to.be.eq('spa-finished');
        });

        it('should keep the state of the newer cycle when an older later cycle finishes after it', async () => {
          const adTag = await configure();
          await adTag.requestAds();
          const release = holdBackRequestAds(adTag, 1);

          dom.reconfigure({ url: 'http://localhost/page-2' });
          const olderCycle = adTag.requestAds();
          dom.reconfigure({ url: 'http://localhost/page-3' });
          expect((await adTag.requestAds()).state).to.be.eq('spa-finished');
          release();
          await olderCycle;
          await tick();

          // the user is on the page the newer cycle requested ads for
          expect(await adTag.refreshAdSlot(manualSlotDomId)).to.be.eq('refreshed');
          await expect(adTag.requestAds()).to.be.rejectedWith(
            'You are trying to refresh ads on the same page'
          );
        });
      });

      it('should validate the location with spa.validateLocation', async () => {
        const runSpy = sandbox.spy(AdPipeline.prototype, 'run');
        const slots = [mkSlot(manualSlotDomId, { loaded: 'manual' })];
        dom.reconfigure({ url: 'http://localhost/page-1' });
        const adTag = createMoliTag(jsDomWindow);
        await adTag.configure({
          ...defaultConfig,
          slots,
          spa: { enabled: true, validateLocation: 'path' }
        });

        const requestAds = adTag.requestAds();
        // same path, so the user did not navigate
        dom.reconfigure({ url: 'http://localhost/page-1?filter=1' });
        expect(await adTag.refreshAdSlot(manualSlotDomId)).to.be.eq('queued');
        await requestAds;
        await tick();

        const loads = runSpy
          .getCalls()
          .filter(call => call.args[0].some(slot => slot.domId === manualSlotDomId));
        expect(loads).to.have.length(1);
      });
    });
  });

  describe('setAudience', () => {
    it('should add the target audience to the runtime config', () => {
      const adTag = createMoliTag(jsDomWindow);
      const expectedAudience: MoliRuntime.AudienceTargeting = {
        userId: 'test',
        hem: { sha256: 'test_sha256' }
      };

      adTag.setAudience(expectedAudience);

      expect(adTag.getRuntimeConfig().audience).to.be.deep.equal(expectedAudience);
    });

    it('audience should be available at runtime in module', async () => {
      const adTag = createMoliTag(jsDomWindow);
      const config = {
        ...newEmptyConfig(defaultSlots),
        modules: {
          pubstack: { enabled: true, tagId: 'test-tag-id' }
        }
      };
      const expectedAudience: MoliRuntime.AudienceTargeting = {
        userId: 'test',
        hem: { sha256: 'test_sha256' }
      };
      let audience: MoliRuntime.AudienceTargeting | undefined;

      const initStep: InitStep = mkInitStep('fake-init', context => {
        audience = context.runtimeConfig__.audience;
        return Promise.resolve();
      });

      const module: IModule = {
        ...fakeModule,
        name: 'pubstack',
        configKey: 'pubstack',
        initSteps__: (): InitStep[] => [initStep]
      };

      adTag.setAudience(expectedAudience);
      adTag.registerModule(module);
      await adTag.configure(config);
      await adTag.requestAds();

      expect(audience).to.be.deep.equal(expectedAudience);
    });
  });

  describe('setConfig', () => {
    it('should override adVolume in the runtime config', () => {
      const adTag = createMoliTag(jsDomWindow);
      adTag.setConfig({ adVolume: 7 });
      expect(adTag.getRuntimeConfig().adVolume).to.equal(7);
    });

    it('should let the last setConfig() call win', () => {
      const adTag = createMoliTag(jsDomWindow);
      adTag.setConfig({ adVolume: 3 });
      adTag.setConfig({ adVolume: 9 });
      expect(adTag.getRuntimeConfig().adVolume).to.equal(9);
    });

    it('should ignore NaN adVolume, log a warning and keep the prior value', () => {
      const adTag = createMoliTag(jsDomWindow);
      const warnSpy = sandbox.spy();
      adTag.setLogger({ ...newNoopLogger(), warn: warnSpy });
      adTag.setConfig({ adVolume: 5 });
      adTag.setConfig({ adVolume: NaN });
      expect(adTag.getRuntimeConfig().adVolume).to.equal(5);
      expect(warnSpy).to.have.been.calledOnce;
    });

    it('should ignore out-of-range adVolume, log a warning and keep the prior value', () => {
      const adTag = createMoliTag(jsDomWindow);
      const warnSpy = sandbox.spy();
      adTag.setLogger({ ...newNoopLogger(), warn: warnSpy });
      adTag.setConfig({ adVolume: 4 });
      adTag.setConfig({ adVolume: 11 });
      adTag.setConfig({ adVolume: 0 });
      expect(adTag.getRuntimeConfig().adVolume).to.equal(4);
      expect(warnSpy).to.have.been.calledTwice;
    });

    it('should append labels across multiple setConfig() calls', () => {
      const adTag = createMoliTag(jsDomWindow);
      adTag.setConfig({ labels: ['foo'] });
      adTag.setConfig({ labels: ['bar', 'baz'] });
      expect(adTag.getRuntimeConfig().labels).to.be.deep.equal(['foo', 'bar', 'baz']);
    });

    it('should append labels set via setConfig() after configure()', () => {
      const adTag = createMoliTag(jsDomWindow);
      adTag.setConfig({ labels: ['pre'] });
      adTag.configure(defaultConfig);
      adTag.setConfig({ labels: ['post'] });
      expect(adTag.getRuntimeConfig().labels).to.be.deep.equal(['pre', 'post']);
    });

    it('should persist labels set via setConfig() in spa mode across requestAds() calls', async () => {
      dom.reconfigure({ url: 'https://localhost/1' });
      const adTag = createMoliTag(jsDomWindow);
      adTag.setConfig({ labels: ['pre'] });
      await adTag.configure({
        slots: defaultSlots,
        spa: { enabled: true, validateLocation: 'href' },
        targeting: { keyValues: {} },
        schain: { supplyChainStartNode: dummySupplyChainNode }
      });
      const state = await adTag.requestAds();
      expect(state.state).to.be.eq('spa-finished');
      const spaState: ISinglePageApp = state as ISinglePageApp;
      expect(spaState.runtimeConfig.labels).to.include('pre');
      expect(spaState.nextRuntimeConfig.labels).to.be.empty;

      dom.reconfigure({ url: 'https://localhost/2' });
      adTag.setConfig({ labels: ['next1'] });
      adTag.setConfig({ labels: ['next2'] });
      expect(spaState.nextRuntimeConfig.labels).to.be.deep.equal(['next1', 'next2']);

      const state2 = await adTag.requestAds();
      const spaState2: ISinglePageApp = state2 as ISinglePageApp;
      expect(spaState2.runtimeConfig.labels).to.contain.all.members(['next1', 'next2']);
      expect(spaState2.nextRuntimeConfig.labels).to.be.empty;
    });

    it('should merge targeting per-key without clobbering previously set keys', () => {
      const adTag = createMoliTag(jsDomWindow);
      adTag.setTargeting('kept', 'value');
      adTag.setConfig({ targeting: { foo: 'bar' } });
      adTag.setConfig({ targeting: { baz: 'qux' } });
      expect(adTag.getRuntimeConfig().keyValues).to.be.deep.equal({
        kept: 'value',
        foo: 'bar',
        baz: 'qux'
      });
    });

    it('should let setConfig() targeting override a key set by an earlier setConfig()/setTargeting() call', () => {
      const adTag = createMoliTag(jsDomWindow);
      adTag.setTargeting('foo', 'initial');
      adTag.setConfig({ targeting: { foo: 'overridden' } });
      expect(adTag.getRuntimeConfig().keyValues).to.be.deep.equal({ foo: 'overridden' });
    });

    it('should persist targeting set via setConfig() in spa mode across requestAds() calls', async () => {
      dom.reconfigure({ url: 'https://localhost/1' });
      const adTag = createMoliTag(jsDomWindow);
      adTag.setConfig({ targeting: { pre: 'value' } });
      await adTag.configure({
        slots: defaultSlots,
        spa: { enabled: true, validateLocation: 'href' },
        targeting: { keyValues: {} },
        schain: { supplyChainStartNode: dummySupplyChainNode }
      });
      const state = await adTag.requestAds();
      const spaState: ISinglePageApp = state as ISinglePageApp;
      expect(spaState.runtimeConfig.keyValues).to.include({ pre: 'value' });
      expect(spaState.nextRuntimeConfig.keyValues).to.be.deep.equal({});

      dom.reconfigure({ url: 'https://localhost/2' });
      adTag.setConfig({ targeting: { next: 'value' } });
      expect(spaState.nextRuntimeConfig.keyValues).to.be.deep.equal({ next: 'value' });

      const state2 = await adTag.requestAds();
      const spaState2: ISinglePageApp = state2 as ISinglePageApp;
      expect(spaState2.runtimeConfig.keyValues).to.include({ next: 'value' });
    });

    it('should fully replace audience via setConfig(), matching setAudience()', () => {
      const adTag = createMoliTag(jsDomWindow);
      adTag.setConfig({ audience: { userId: 'first' } });
      adTag.setConfig({ audience: { userId: 'second' } });
      expect(adTag.getRuntimeConfig().audience).to.be.deep.equal({ userId: 'second' });
    });

    it('should write audience onto nextRuntimeConfig in spa mode, matching setAudience()', async () => {
      const adTag = createMoliTag(jsDomWindow);
      await adTag.configure({
        slots: defaultSlots,
        spa: { enabled: true, validateLocation: 'href' },
        targeting: { keyValues: {} },
        schain: { supplyChainStartNode: dummySupplyChainNode }
      });
      const state = await adTag.requestAds();
      const spaState: ISinglePageApp = state as ISinglePageApp;

      // note: like setAudience(), the runtime config's audience field isn't carried forward
      // across spa cycles by newEmptyRuntimeConfig() - only labels/keyValues/adUnitPathVariables
      // are. setConfig({ audience }) matches that existing behavior rather than changing it.
      adTag.setConfig({ audience: { userId: 'next' } });
      expect(spaState.nextRuntimeConfig.audience).to.be.deep.equal({ userId: 'next' });
    });

    it('should fully replace adUnitPathVariables via setConfig(), matching setAdUnitPathVariables()', () => {
      const adTag = createMoliTag(jsDomWindow);
      adTag.setConfig({ adUnitPathVariables: { foo: 'value' } });
      adTag.setConfig({ adUnitPathVariables: { bar: 'value2' } });
      expect(adTag.getRuntimeConfig().adUnitPathVariables).to.be.deep.equal({ bar: 'value2' });
    });

    it('should persist adUnitPathVariables set via setConfig() in spa mode across requestAds() calls', async () => {
      dom.reconfigure({ url: 'https://localhost/1' });
      const adTag = createMoliTag(jsDomWindow);
      adTag.setConfig({ adUnitPathVariables: { foo: 'pre' } });
      await adTag.configure({
        slots: defaultSlots,
        spa: { enabled: true, validateLocation: 'href' },
        targeting: { keyValues: {} },
        schain: { supplyChainStartNode: dummySupplyChainNode }
      });
      const state = await adTag.requestAds();
      const spaState: ISinglePageApp = state as ISinglePageApp;
      expect(spaState.runtimeConfig.adUnitPathVariables).to.be.deep.equal({ foo: 'pre' });

      dom.reconfigure({ url: 'https://localhost/2' });
      adTag.setConfig({ adUnitPathVariables: { foo: 'next' } });
      expect(spaState.nextRuntimeConfig.adUnitPathVariables).to.be.deep.equal({ foo: 'next' });

      const state2 = await adTag.requestAds();
      const spaState2: ISinglePageApp = state2 as ISinglePageApp;
      expect(spaState2.runtimeConfig.adUnitPathVariables).to.be.deep.equal({ foo: 'next' });
    });

    it('should override the config-supplied ad volume end-to-end: setConfig({adVolume: 7}) + requestAds() activates av1..av7', async () => {
      const adTag = createMoliTag(jsDomWindow);
      const config: MoliConfig = {
        ...defaultConfig,
        targeting: { keyValues: {}, adVolume: 2 },
        modules: { custom: { enabled: true } }
      };
      let supportedLabels: string[] = [];
      const module: IModule = {
        ...fakeModule,
        name: 'custom',
        configureSteps__: () => [
          mkConfigureStep('label-spy', context => {
            supportedLabels = context.labelConfigService__.getSupportedLabels();
            return Promise.resolve();
          })
        ]
      };

      adTag.setConfig({ adVolume: 7 });
      adTag.registerModule(module);
      await adTag.configure(config);
      await adTag.requestAds();

      const avLabels = supportedLabels.filter(label => label.startsWith('av'));
      expect(avLabels).to.have.members(['av1', 'av2', 'av3', 'av4', 'av5', 'av6', 'av7']);
    });
  });

  describe('ortb2', () => {
    it('should return the static ortb2 from the config via getPageTargeting()', async () => {
      const adTag = createMoliTag(jsDomWindow);
      await adTag.configure({
        ...defaultConfig,
        targeting: { keyValues: {}, ortb2: { site: { content: { title: 'static title' } } } }
      });
      expect(adTag.getPageTargeting().ortb2).to.be.deep.equal({
        site: { content: { title: 'static title' } }
      });
    });

    it('should return an empty object when neither half is set', () => {
      const adTag = createMoliTag(jsDomWindow);
      expect(adTag.getPageTargeting().ortb2).to.be.deep.equal({});
    });

    it('should deep merge ortb2 set via setConfig() into the runtime config', () => {
      const adTag = createMoliTag(jsDomWindow);
      adTag.setConfig({ ortb2: { site: { content: { title: 'first' } } } });
      adTag.setConfig({ ortb2: { site: { content: { language: 'de' } } } });
      expect(adTag.getRuntimeConfig().ortb2).to.be.deep.equal({
        site: { content: { title: 'first', language: 'de' } }
      });
    });

    it('should concatenate arrays across multiple setConfig() calls', () => {
      const adTag = createMoliTag(jsDomWindow);
      adTag.setConfig({ ortb2: { site: { cat: ['IAB1'] } } });
      adTag.setConfig({ ortb2: { site: { cat: ['IAB2'] } } });
      expect(adTag.getRuntimeConfig().ortb2).to.be.deep.equal({ site: { cat: ['IAB1', 'IAB2'] } });
    });

    it('should let runtime ortb2 win over the static half on scalars', async () => {
      const adTag = createMoliTag(jsDomWindow);
      await adTag.configure({
        ...defaultConfig,
        targeting: {
          keyValues: {},
          ortb2: { site: { content: { title: 'static title', language: 'de' } } }
        }
      });
      adTag.setConfig({ ortb2: { site: { content: { title: 'runtime title' } } } });
      expect(adTag.getPageTargeting().ortb2).to.be.deep.equal({
        site: { content: { title: 'runtime title', language: 'de' } }
      });
    });

    it('should concatenate arrays of the static and the runtime half in getPageTargeting()', async () => {
      const adTag = createMoliTag(jsDomWindow);
      await adTag.configure({
        ...defaultConfig,
        targeting: { keyValues: {}, ortb2: { site: { cat: ['IAB1'] } } }
      });
      adTag.setConfig({ ortb2: { site: { cat: ['IAB2'] } } });
      expect(adTag.getPageTargeting().ortb2).to.be.deep.equal({ site: { cat: ['IAB1', 'IAB2'] } });
    });

    it('should not let getPageTargeting() mutate the static or the runtime half', async () => {
      const adTag = createMoliTag(jsDomWindow);
      await adTag.configure({
        ...defaultConfig,
        targeting: { keyValues: {}, ortb2: { site: { cat: ['IAB1'] } } }
      });
      adTag.setConfig({ ortb2: { site: { cat: ['IAB2'] } } });
      adTag.getPageTargeting();
      expect(adTag.getPageTargeting().ortb2).to.be.deep.equal({ site: { cat: ['IAB1', 'IAB2'] } });
      expect(adTag.getRuntimeConfig().ortb2).to.be.deep.equal({ site: { cat: ['IAB2'] } });
    });

    it('should not alias the static half when only it sets an array', async () => {
      const staticOrtb2 = { site: { cat: ['IAB1'] } };
      const adTag = createMoliTag(jsDomWindow);
      await adTag.configure({
        ...defaultConfig,
        targeting: { keyValues: {}, ortb2: staticOrtb2 }
      });

      adTag.getPageTargeting().ortb2?.site?.cat?.push('IAB-injected');

      expect(staticOrtb2.site.cat).to.be.deep.equal(['IAB1']);
      expect(adTag.getPageTargeting().ortb2).to.be.deep.equal({ site: { cat: ['IAB1'] } });
    });

    it('should not alias the runtime half when only it sets an array', () => {
      const adTag = createMoliTag(jsDomWindow);
      adTag.setConfig({ ortb2: { site: { cat: ['IAB1'] } } });

      adTag.getPageTargeting().ortb2?.site?.cat?.push('IAB-injected');

      expect(adTag.getRuntimeConfig().ortb2).to.be.deep.equal({ site: { cat: ['IAB1'] } });
    });

    it('should not keep a reference to the array the caller passed to setConfig()', () => {
      const callerOwned = { site: { cat: ['IAB1'] } };
      const adTag = createMoliTag(jsDomWindow);
      adTag.setConfig({ ortb2: callerOwned });

      callerOwned.site.cat.push('IAB-added-later');

      expect(adTag.getRuntimeConfig().ortb2).to.be.deep.equal({ site: { cat: ['IAB1'] } });
    });

    it('should reset the runtime ortb2 on each spa requestAds() call', async () => {
      dom.reconfigure({ url: 'https://localhost/1' });
      const adTag = createMoliTag(jsDomWindow);
      adTag.setConfig({ ortb2: { site: { content: { title: 'page 1' } } } });
      await adTag.configure({
        slots: defaultSlots,
        spa: { enabled: true, validateLocation: 'href' },
        targeting: { keyValues: {} },
        schain: { supplyChainStartNode: dummySupplyChainNode }
      });
      const state = await adTag.requestAds();
      const spaState: ISinglePageApp = state as ISinglePageApp;
      // kept via keepTargeting on the current cycle, reset for the next one
      expect(spaState.runtimeConfig.ortb2).to.be.deep.equal({
        site: { content: { title: 'page 1' } }
      });
      expect(spaState.nextRuntimeConfig.ortb2).to.be.deep.equal({});

      dom.reconfigure({ url: 'https://localhost/2' });
      adTag.setConfig({ ortb2: { site: { content: { title: 'page 2' } } } });
      expect(spaState.nextRuntimeConfig.ortb2).to.be.deep.equal({
        site: { content: { title: 'page 2' } }
      });

      const state2 = await adTag.requestAds();
      const spaState2: ISinglePageApp = state2 as ISinglePageApp;
      expect(spaState2.runtimeConfig.ortb2).to.be.deep.equal({
        site: { content: { title: 'page 2' } }
      });
      expect(spaState2.nextRuntimeConfig.ortb2).to.be.deep.equal({});
    });

    it('should reflect the current page ortb2 in getPageTargeting() after a spa navigation', async () => {
      dom.reconfigure({ url: 'https://localhost/1' });
      const adTag = createMoliTag(jsDomWindow);
      adTag.setConfig({ ortb2: { site: { content: { title: 'page 1' } } } });
      await adTag.configure({
        slots: defaultSlots,
        spa: { enabled: true, validateLocation: 'href' },
        targeting: { keyValues: {} },
        schain: { supplyChainStartNode: dummySupplyChainNode }
      });
      await adTag.requestAds();
      expect(adTag.getPageTargeting().ortb2).to.be.deep.equal({
        site: { content: { title: 'page 1' } }
      });

      dom.reconfigure({ url: 'https://localhost/2' });
      adTag.setConfig({ ortb2: { site: { content: { title: 'page 2' } } } });
      await adTag.requestAds();
      expect(adTag.getPageTargeting().ortb2).to.be.deep.equal({
        site: { content: { title: 'page 2' } }
      });
    });
  });

  describe('setAdUnitPathVariables', () => {
    it('should add adUnitPath variables to the config', () => {
      const adTag = createMoliTag(jsDomWindow);
      adTag.setAdUnitPathVariables({ foo: 'value' });
      adTag.configure(defaultConfig);
      const targeting = adTag.getPageTargeting();
      expect(targeting).to.be.ok;
      expect(targeting.adUnitPathVariables).to.be.deep.equals({
        foo: 'value'
      });
    });

    it('should merge adUnitPath variables from static and runtime config', () => {
      const adTag = createMoliTag(jsDomWindow);
      adTag.setAdUnitPathVariables({ foo: 'value', client: 'client' });
      adTag.configure({
        slots: defaultSlots,
        targeting: {
          adUnitPathVariables: { foo: 'dismissed', server: 'server' },
          keyValues: {}
        },
        schain: {
          supplyChainStartNode: dummySupplyChainNode
        }
      });
      const targeting = adTag.getPageTargeting();
      expect(targeting).to.be.ok;
      expect(targeting.adUnitPathVariables).to.be.deep.equals({
        foo: 'value',
        server: 'server',
        client: 'client'
      });
    });

    it('should persists the variables in spa mode for all requestAd() calls', async () => {
      dom.reconfigure({
        url: 'https://localhost/1'
      });
      const adTag = createMoliTag(jsDomWindow);
      adTag.setAdUnitPathVariables({ foo: 'value' });
      await adTag.configure({
        slots: defaultSlots,
        spa: { enabled: true, validateLocation: 'href' },
        targeting: {
          keyValues: {},
          adUnitPathVariables: {}
        },
        schain: {
          supplyChainStartNode: dummySupplyChainNode
        }
      });
      expect(adTag.getState()).to.be.eq('configured');
      expect(adTag.getPageTargeting().adUnitPathVariables).to.be.deep.equals({
        foo: 'value'
      });

      const state = await adTag.requestAds();
      expect(state.state).to.be.eq('spa-finished');
      const spaState: ISinglePageApp = state as ISinglePageApp;
      expect(spaState.config).to.be.ok;
      expect(spaState.runtimeConfig.adUnitPathVariables).to.be.deep.equals({ foo: 'value' });
      expect(spaState.nextRuntimeConfig.adUnitPathVariables).to.be.empty;

      dom.reconfigure({
        url: 'https://localhost/2'
      });
      // set targeting for next page
      adTag.setAdUnitPathVariables({ foo: 'value', bar: 'value2' });
      expect(spaState.runtimeConfig.adUnitPathVariables).to.be.deep.equals({
        foo: 'value'
      });
      expect(adTag.getPageTargeting().adUnitPathVariables).to.be.deep.equals({
        foo: 'value'
      });

      expect(spaState.nextRuntimeConfig.adUnitPathVariables).to.be.deep.equals({
        foo: 'value',
        bar: 'value2'
      });
      const state2 = await adTag.requestAds();
      expect(state2.state).to.be.eq('spa-finished');
      expect(adTag.getPageTargeting().adUnitPathVariables).to.be.deep.equals({
        foo: 'value',
        bar: 'value2'
      });
    });
  });
  describe('resolveAdUnitPath', () => {
    describe('configure state', () => {
      it('should resolve without variables being set', () => {
        const adTag = createMoliTag(jsDomWindow);
        expect(adTag.resolveAdUnitPath('/foo/bar')).to.be.equals('/foo/bar');
      });
      it('should resolve with variables being set', () => {
        const adTag = createMoliTag(jsDomWindow);
        adTag.setAdUnitPathVariables({ foo: 'value' });
        expect(adTag.resolveAdUnitPath('/foo/{foo}')).to.be.equals('/foo/value');
      });
      it('should throw an error when using undefined variables', () => {
        const adTag = createMoliTag(jsDomWindow);
        expect(() => adTag.resolveAdUnitPath('/foo/{foo}')).to.throw(
          Error,
          'path variable "foo" is not defined'
        );
      });
    });

    describe('all other states', () => {
      it('should resolve from the config.targeting.adUnitPathVariables', () => {
        const adTag = createMoliTag(jsDomWindow);
        adTag.setAdUnitPathVariables({ foo: 'value' });
        adTag.configure(defaultConfig);

        expect(adTag.resolveAdUnitPath('/foo/{foo}')).to.be.equals('/foo/value');
      });
    });
  });

  describe('setTargeting()', () => {
    it('should add key-values to the config', () => {
      const adTag = createMoliTag(jsDomWindow);
      adTag.setTargeting('pre', 'configure1');
      adTag.configure(defaultConfig);
      adTag.setTargeting('post', 'configure2');

      const config = adTag.getPageTargeting();
      expect(config).to.be.ok;
      expect(config.keyValues).to.be.deep.equals({
        pre: 'configure1',
        post: 'configure2'
      });
    });

    it('should override preexisting values', () => {
      const adTag = createMoliTag(jsDomWindow);
      adTag.setTargeting('pre', 'configure1');
      adTag.configure({
        slots: defaultSlots,
        targeting: {
          keyValues: {
            pre: 'dismiss',
            post: 'dismiss'
          }
        },
        schain: {
          supplyChainStartNode: dummySupplyChainNode
        }
      });
      adTag.setTargeting('post', 'configure2');

      const config = adTag.getPageTargeting();
      expect(config).to.be.ok;
      expect(config.keyValues).to.be.deep.equals({
        pre: 'configure1',
        post: 'configure2'
      });
    });

    it('should add ABtest key-value between 1 and 100 in configured state calling requestAds() ', async () => {
      const adTag = createMoliTag(jsDomWindow);
      await adTag.configure(defaultConfig);

      expect(adTag.getState()).to.be.eq('configured');
      const state = await adTag.requestAds();
      expect(state.state).to.be.eq('finished');

      const keyValues = adTag.getPageTargeting().keyValues;
      expect(keyValues.ABtest).to.be.not.undefined;
      const abTest = Number(keyValues.ABtest);
      expect(abTest).to.be.gte(1);
      expect(abTest).to.be.lte(100);
    });

    it('should persists the initial key-values in spa mode for all requestAd() calls', async () => {
      const googletagSetConfigSpy = sandbox.spy(jsDomWindow.googletag, 'setConfig');
      dom.reconfigure({
        url: 'https://localhost/1'
      });
      const adTag = createMoliTag(jsDomWindow);
      adTag.setTargeting('dynamicKeyValuePre', 'value');
      await adTag.configure({
        slots: defaultSlots,
        spa: { enabled: true, validateLocation: 'href' },
        targeting: {
          keyValues: { keyFromAdConfig: 'value' },
          labels: []
        },
        schain: {
          supplyChainStartNode: dummySupplyChainNode
        }
      });
      adTag.setTargeting('dynamicKeyValuePost', 'value');

      expect(adTag.getState()).to.be.eq('configured');
      const state = await adTag.requestAds();
      expect(state.state).to.be.eq('spa-finished');
      const spaState1: ISinglePageApp = state as ISinglePageApp;
      expect(spaState1.config).to.be.ok;
      expect(spaState1.nextRuntimeConfig.keyValues).to.be.deep.equal({});
      expect(googletagSetConfigSpy).calledWithMatch({
        targeting: Sinon.match.has('dynamicKeyValuePre', 'value')
      });
      expect(googletagSetConfigSpy).calledWithMatch({
        targeting: Sinon.match.has('dynamicKeyValuePost', 'value')
      });
      expect(googletagSetConfigSpy).calledWithMatch({
        targeting: Sinon.match.has('keyFromAdConfig', 'value')
      });
      expect(googletagSetConfigSpy).calledWithMatch({
        targeting: Sinon.match.has('ABtest', Sinon.match.any)
      });

      googletagSetConfigSpy.resetHistory();
      dom.reconfigure({
        url: 'https://localhost/2'
      });
      // set targeting for next page
      adTag.setTargeting('kv1', 'value');
      adTag.setTargeting('kv2', 'value');

      expect(spaState1.nextRuntimeConfig.keyValues).to.be.deep.equals({
        kv1: 'value',
        kv2: 'value'
      });

      const nextState = await adTag.requestAds();
      expect(nextState.state).to.be.eq('spa-finished');
      const spaState2: ISinglePageApp = nextState as ISinglePageApp;
      expect(spaState2.nextRuntimeConfig.keyValues).to.be.deep.equal({});

      const keyValues = adTag.getPageTargeting().keyValues;
      expect(keyValues).to.have.all.keys(['ABtest', 'keyFromAdConfig', 'kv1', 'kv2']);
      expect(keyValues).to.have.property('keyFromAdConfig', 'value');
      expect(keyValues).to.have.property('kv1', 'value');
      expect(keyValues).to.have.property('kv2', 'value');
      expect(keyValues).to.not.have.property('dynamicKeyValuePre', 'value');
      expect(keyValues).to.not.have.property('dynamicKeyValuePost', 'value');

      expect(googletagSetConfigSpy.callCount).to.be.gte(4);
      expect(googletagSetConfigSpy).calledWithMatch({
        targeting: Sinon.match.has('keyFromAdConfig', 'value')
      });
      expect(googletagSetConfigSpy).calledWithMatch({ targeting: Sinon.match.has('kv1', 'value') });
      expect(googletagSetConfigSpy).calledWithMatch({ targeting: Sinon.match.has('kv2', 'value') });
      expect(googletagSetConfigSpy).calledWithMatch({
        targeting: Sinon.match.has('ABtest', Sinon.match.any)
      });
    });
  });

  describe('addLabel()', () => {
    it('should add label to the config', () => {
      const adTag = createMoliTag(jsDomWindow);
      adTag.addLabel('pre');
      adTag.configure(defaultConfig);
      adTag.addLabel('post');

      const targeting = adTag.getPageTargeting();
      expect(targeting.labels).to.be.deep.equals(['pre', 'post']);
    });

    it('should append to preexisting values', () => {
      const adTag = createMoliTag(jsDomWindow);
      adTag.addLabel('pre');
      adTag.configure({
        slots: defaultSlots,
        targeting: {
          keyValues: {},
          labels: ['pre-existing']
        },
        schain: {
          supplyChainStartNode: dummySupplyChainNode
        }
      });
      adTag.addLabel('post');

      const targeting = adTag.getPageTargeting();
      expect(targeting!.labels).to.be.deep.equals(['pre-existing', 'pre', 'post']);
    });

    it('should persists the initial labels in spa mode for all requestAd() calls', async () => {
      dom.reconfigure({
        url: 'https://localhost/1'
      });
      const adTag = createMoliTag(jsDomWindow);
      adTag.addLabel('dynamicLabelPre');
      await adTag.configure({
        slots: defaultSlots,
        spa: { enabled: true, validateLocation: 'href' },
        targeting: {
          keyValues: {},
          labels: ['a9']
        },
        schain: {
          supplyChainStartNode: dummySupplyChainNode
        }
      });
      adTag.addLabel('dynamicLabelPost');

      expect(adTag.getState()).to.be.eq('configured');
      expect(adTag.getPageTargeting().labels).to.contain.all.members([
        'dynamicLabelPre',
        'dynamicLabelPost',
        'a9'
      ]);
      const state = await adTag.requestAds();
      expect(state.state).to.be.eq('spa-finished');
      const spaState: ISinglePageApp = state as ISinglePageApp;
      expect(spaState.config).to.be.ok;
      expect(spaState.nextRuntimeConfig.labels).to.be.empty;
      dom.reconfigure({
        url: 'https://localhost/2'
      });
      // set targeting for next page
      adTag.addLabel('label1');
      adTag.addLabel('label2');

      expect(spaState.nextRuntimeConfig.labels).to.contain.all.members(['label1', 'label2']);
      const state2 = await adTag.requestAds();
      expect(state2.state).to.be.eq('spa-finished');

      const spaState2: ISinglePageApp = state2 as ISinglePageApp;
      expect(spaState2.nextRuntimeConfig.labels).to.be.empty;
      expect(adTag.getPageTargeting().labels).to.contain.all.members(['a9', 'label1', 'label2']);
    });
  });

  describe('setLogger()', () => {
    it('should set the given logger instance', () => {
      const adTag = createMoliTag(jsDomWindow);
      const customLogger: MoliRuntime.MoliLogger = {
        debug: () => {
          return;
        },
        info: () => {
          return;
        },
        warn: () => {
          return;
        },
        error: () => {
          return;
        }
      };

      adTag.setLogger(customLogger);
      adTag.configure(defaultConfig);

      const config = adTag.getRuntimeConfig();
      expect(config).to.be.ok;
      expect(config!.logger).to.be.equal(customLogger);
    });
  });

  describe('hooks', () => {
    it('should add the beforeRequestAds hook and call it', async () => {
      const adTag = createMoliTag(jsDomWindow);

      const beforeRequestAdsHook = (_: MoliConfig) => {
        return;
      };

      const hookSpy = sandbox.spy(beforeRequestAdsHook);

      adTag.beforeRequestAds(hookSpy);
      await adTag.configure(defaultConfig);
      await adTag.requestAds();
      expect(hookSpy).to.be.calledOnce;
    });

    [2, 3].forEach(callCounts => {
      it(`should add ${callCounts} beforeRequestAds hooks and call all`, async () => {
        const adTag = createMoliTag(jsDomWindow);

        const beforeRequestAdsHook = (_: MoliConfig) => {
          return;
        };

        const hookSpy = sandbox.spy(beforeRequestAdsHook);

        [...Array.from(new Array(callCounts).keys())].forEach(_ => adTag.beforeRequestAds(hookSpy));
        await adTag.configure(defaultConfig);
        await adTag.requestAds();
        expect(hookSpy).to.be.callCount(callCounts);
      });
    });

    it('should catch errors in beforeRequestAds hook', async () => {
      const adTag = createMoliTag(jsDomWindow);

      const beforeRequestAdsHook = (_: MoliConfig) => {
        throw new Error('oh no!');
      };

      const hookSpy = sandbox.spy(beforeRequestAdsHook);

      adTag.beforeRequestAds(hookSpy);
      await adTag.configure(defaultConfig);
      const result = await adTag.requestAds();
      expect(hookSpy).to.be.calledOnce;
      expect(result.state).not.to.be.eq('error');
    });

    it('should add the beforeRequestAds hook with spa state if requestAds() was successful', async () => {
      const adTag = createMoliTag(jsDomWindow);

      const beforeRequestAdsHook = (_: MoliConfig) => {
        return;
      };

      const hookSpy = sandbox.spy(beforeRequestAdsHook);

      adTag.beforeRequestAds(hookSpy);
      await adTag.configure({ ...defaultConfig, spa: { enabled: true, validateLocation: 'href' } });
      await adTag.requestAds();
      expect(hookSpy).to.be.calledOnce;
    });

    it('should add the beforeRequestAds hooks and call them on each requestAds() call', async () => {
      const adTag = createMoliTag(jsDomWindow);

      const beforeRequestAdsHook = (_: MoliConfig) => {
        return;
      };

      const hookSpy = sandbox.spy(beforeRequestAdsHook);

      adTag.beforeRequestAds(hookSpy);
      await adTag.configure({ ...defaultConfig, spa: { enabled: true, validateLocation: 'href' } });
      await adTag.requestAds();
      dom.reconfigure({
        url: 'https://localhost/page-one'
      });
      await adTag.requestAds();
      expect(hookSpy).to.be.calledTwice;
    });

    it('should (conditionally) add labels to the ad tag config in beforeRequestAds hook in spa mode also after the first requestAds()', async () => {
      const adTag = createMoliTag(jsDomWindow);
      let condition = false;
      const beforeRequestAdsHook = (_: MoliConfig) => {
        if (condition) {
          adTag.addLabel('testLabel');
        }
      };
      adTag.beforeRequestAds(beforeRequestAdsHook);
      await adTag.configure({ ...defaultConfig, spa: { enabled: true, validateLocation: 'none' } });

      await adTag.requestAds();
      const labelsAfterFirstRequestAds = adTag.getRuntimeConfig().labels;
      expect(labelsAfterFirstRequestAds).not.to.include('testLabel');

      condition = true;
      await adTag.requestAds();
      const labelsAfterSecondRequestAds = adTag.getRuntimeConfig().labels;
      expect(labelsAfterSecondRequestAds).to.include('testLabel');
    });

    it('should catch errors in beforeRequestAds hook in spa mode', async () => {
      const adTag = createMoliTag(jsDomWindow);

      const beforeRequestAdsHook = (_: MoliConfig) => {
        throw new Error('oh no!');
      };

      const hookSpy = sandbox.spy(beforeRequestAdsHook);

      adTag.beforeRequestAds(hookSpy);
      await adTag.configure({ ...defaultConfig, spa: { enabled: true, validateLocation: 'href' } });
      const result = await adTag.requestAds();
      expect(hookSpy).to.be.calledOnce;
      expect(result.state).not.to.be.eq('error');
    });

    it('should add the afterRequestAds hook if requestAds() was successful', async () => {
      const adTag = createMoliTag(jsDomWindow);

      const afterRequestAdsHook = (_: state.AfterRequestAdsStates) => {
        return;
      };

      const hookSpy = sandbox.spy(afterRequestAdsHook);

      adTag.afterRequestAds(hookSpy);
      await adTag.configure(defaultConfig);
      await adTag.requestAds();
      expect(hookSpy).to.be.calledOnce;
      expect(hookSpy).to.be.calledOnceWithExactly('finished');
    });

    [2, 3].forEach(callCounts => {
      it(`should add ${callCounts} afterRequestAds hooks and call all`, async () => {
        const adTag = createMoliTag(jsDomWindow);

        const afterRequestAdsHook = (_: state.AfterRequestAdsStates) => {
          return;
        };

        const hookSpy = sandbox.spy(afterRequestAdsHook);

        [...Array.from(new Array(callCounts).keys())].forEach(_ => adTag.afterRequestAds(hookSpy));
        await adTag.configure(defaultConfig);
        await adTag.requestAds();
        expect(hookSpy).to.be.callCount(callCounts);
        expect(hookSpy).to.be.calledWith('finished');
      });
    });

    it('should add the afterRequestAds hook with spa state if requestAds() was successful', async () => {
      const adTag = createMoliTag(jsDomWindow);

      const afterRequestAdsHook = (_: state.AfterRequestAdsStates) => {
        return;
      };

      const hookSpy = sandbox.spy(afterRequestAdsHook);

      adTag.afterRequestAds(hookSpy);
      await adTag.configure({ ...defaultConfig, spa: { enabled: true, validateLocation: 'href' } });
      await adTag.requestAds();
      expect(hookSpy).to.be.calledOnce;
      expect(hookSpy).to.be.calledOnceWithExactly('spa-finished');
    });

    it('should call the afterRequestAds hook with finished state on each requestAds() call', async () => {
      const adTag = createMoliTag(jsDomWindow);
      dom.reconfigure({
        url: 'https://localhost/'
      });

      const afterRequestAdsHook = (_: state.AfterRequestAdsStates) => {
        return;
      };

      const hookSpy = sandbox.spy(afterRequestAdsHook);

      adTag.afterRequestAds(hookSpy);
      await adTag.configure({ ...defaultConfig, spa: { enabled: true, validateLocation: 'href' } });
      await adTag.requestAds();
      expect(hookSpy).to.be.calledOnce;
      expect(hookSpy).to.be.calledOnceWithExactly('spa-finished');
      dom.reconfigure({
        url: 'https://localhost/home'
      });
      await adTag.requestAds();
      expect(hookSpy).to.be.calledTwice;
      expect(hookSpy.secondCall.args[0]).to.be.equal('spa-finished');
    });

    it('should add the afterRequestAds hook with error state if requestAds() failed', async () => {
      jsDomWindow.googletag = {
        ...createGoogletagStub(),
        pubadsReady: undefined,
        cmd: {
          push(_: Function): void {
            throw Error('trigger an error!');
          }
        }
      };
      const adTag = createMoliTag(jsDomWindow);

      const afterRequestAdsHook = (_: state.AfterRequestAdsStates) => {
        return;
      };

      const hookSpy = sandbox.spy(afterRequestAdsHook);

      adTag.afterRequestAds(hookSpy);
      await adTag.configure(defaultConfig);
      await adTag.requestAds();
      expect(hookSpy).to.be.calledOnce;
      expect(hookSpy).to.be.calledOnceWithExactly('error');
    });
  });

  describe('rewardedAd', () => {
    it('should queue the call and resolve once the finished state is reached', async () => {
      const adTag = createMoliTag(jsDomWindow);

      // called in configurable state - must be queued
      const result = adTag.rewardedAd();

      await adTag.configure(defaultConfig);
      await adTag.requestAds();
      expect(adTag.getState()).to.be.eq('finished');

      // no rewardedAd config -> the queued call resolves with empty once finished
      expect(await result).to.deep.equal({ state: 'empty' });
    });

    it('should resolve immediately in the finished state', async () => {
      const adTag = createMoliTag(jsDomWindow);
      await adTag.configure(defaultConfig);
      await adTag.requestAds();
      expect(adTag.getState()).to.be.eq('finished');

      const result = await adTag.rewardedAd();
      expect(result).to.deep.equal({ state: 'empty' });
    });

    it('should resolve a dynamic gam ad unit path through resolveAdUnitPath', async () => {
      const defineOutOfPageSlotSpy = sandbox.spy(jsDomWindow.googletag, 'defineOutOfPageSlot');
      const adTag = createMoliTag(jsDomWindow);
      await adTag.configure({
        ...defaultConfig,
        globalAuctionContext: {
          rewardedAd: {
            enabled: true,
            priority: ['gam'],
            // the googletag stub never fires any rewarded event, so the attempt resolves
            // empty through the timeout - keep it short
            timeoutMs: 10,
            gam: { adUnitPath: '/123/content_1/{device}' }
          }
        }
      });
      await adTag.requestAds();
      expect(adTag.getState()).to.be.eq('finished');

      const result = await adTag.rewardedAd();
      expect(result).to.deep.equal({ state: 'empty' });

      expect(defineOutOfPageSlotSpy).to.have.been.calledOnce;
      // no labelSizeConfig -> the device label defaults to mobile
      expect(defineOutOfPageSlotSpy.firstCall.args[0]).to.be.eq('/123/content_1/mobile');
    });

    it('should resolve queued calls with an error result if requestAds() fails', async () => {
      jsDomWindow.googletag = {
        ...createGoogletagStub(),
        pubadsReady: undefined,
        cmd: {
          push(_: Function): void {
            throw Error('trigger an error!');
          }
        }
      };
      const adTag = createMoliTag(jsDomWindow);

      const result = adTag.rewardedAd();

      await adTag.configure(defaultConfig);
      await adTag.requestAds();
      expect(adTag.getState()).to.be.eq('error');

      expect(await result).to.deep.equal({ state: 'error', reason: 'ad-tag-error' });
    });

    it('should resolve with an error result in the error state', async () => {
      jsDomWindow.googletag = {
        ...createGoogletagStub(),
        pubadsReady: undefined,
        cmd: {
          push(_: Function): void {
            throw Error('trigger an error!');
          }
        }
      };
      const adTag = createMoliTag(jsDomWindow);
      await adTag.configure(defaultConfig);
      await adTag.requestAds();
      expect(adTag.getState()).to.be.eq('error');

      const result = await adTag.rewardedAd();
      expect(result).to.deep.equal({ state: 'error', reason: 'ad-tag-error' });
    });
  });

  describe('environment override', () => {
    const expectEnvironment = (adTag: MoliTag, environment: Environment | undefined) => {
      const config = adTag.getRuntimeConfig();
      expect(config).to.be.ok;
      expect(config.environment).to.be.equal(environment);
    };

    describe('with query parameter', () => {
      it('should override the environment with test and save that in session storage', () => {
        const adTag = createMoliTag(jsDomWindow);

        dom.reconfigure({
          url: 'https://localhost?moliEnv=test'
        });

        expect(jsDomWindow.sessionStorage.getItem(BrowserStorageKeys.moliEnv)).to.be.null;

        adTag.configure(defaultConfig);

        expectEnvironment(adTag, 'test');
        expect(jsDomWindow.sessionStorage.getItem(BrowserStorageKeys.moliEnv)).to.be.equal('test');
      });

      it('should override the environment with production and save that in session storage', () => {
        const adTag = createMoliTag(jsDomWindow);

        dom.reconfigure({
          url: 'https://localhost?moliEnv=production'
        });

        expect(jsDomWindow.sessionStorage.getItem(BrowserStorageKeys.moliEnv)).to.be.null;

        adTag.configure(defaultConfig);

        expectEnvironment(adTag, 'production');
        expect(jsDomWindow.sessionStorage.getItem(BrowserStorageKeys.moliEnv)).to.be.equal(
          'production'
        );
      });

      it('should not change the default environment (production) if query parameter is invalid', () => {
        const adTag = createMoliTag(jsDomWindow);

        dom.reconfigure({
          url: 'https://localhost?moliEnv=wrong'
        });

        adTag.configure(defaultConfig);

        expectEnvironment(adTag, 'production');
      });
    });

    describe('with session storage', () => {
      it('should override the environment with test', () => {
        const adTag = createMoliTag(jsDomWindow);
        jsDomWindow.sessionStorage.setItem(BrowserStorageKeys.moliEnv, 'test');
        adTag.configure(defaultConfig);
        expectEnvironment(adTag, 'test');
      });

      it('should override the environment with production', () => {
        const adTag = createMoliTag(jsDomWindow);
        jsDomWindow.sessionStorage.setItem(BrowserStorageKeys.moliEnv, 'production');
        adTag.configure(defaultConfig);
        expectEnvironment(adTag, 'production');
      });

      it('should not change the default environment (production) if the value is invalid', () => {
        const adTag = createMoliTag(jsDomWindow);
        jsDomWindow.sessionStorage.setItem(BrowserStorageKeys.moliEnv, 'wrong');
        adTag.configure(defaultConfig);
        expectEnvironment(adTag, 'production');
      });
    });

    describe('with local storage', () => {
      it('should override the environment with test', () => {
        const adTag = createMoliTag(jsDomWindow);
        jsDomWindow.localStorage.setItem(BrowserStorageKeys.moliEnv, 'test');
        adTag.configure(defaultConfig);
        expectEnvironment(adTag, 'test');
      });

      it('should override the environment with production', () => {
        const adTag = createMoliTag(jsDomWindow);
        jsDomWindow.localStorage.setItem(BrowserStorageKeys.moliEnv, 'production');
        adTag.configure(defaultConfig);
        expectEnvironment(adTag, 'production');
      });

      it('should not change the default environment (production) if the value is invalid', () => {
        const adTag = createMoliTag(jsDomWindow);
        jsDomWindow.localStorage.setItem(BrowserStorageKeys.moliEnv, 'wrong');
        adTag.configure(defaultConfig);
        expectEnvironment(adTag, 'production');
      });
    });

    describe('precedences', () => {
      it('query parameter has the highest precedence', () => {
        const adTag = createMoliTag(jsDomWindow);

        dom.reconfigure({
          url: 'https://localhost?moliEnv=test'
        });
        jsDomWindow.sessionStorage.setItem(BrowserStorageKeys.moliEnv, 'production');
        jsDomWindow.localStorage.setItem(BrowserStorageKeys.moliEnv, 'production');

        adTag.configure(defaultConfig);

        expectEnvironment(adTag, 'test');
      });

      it('session storage has a higher precedence than local storage', () => {
        const adTag = createMoliTag(jsDomWindow);

        jsDomWindow.sessionStorage.setItem(BrowserStorageKeys.moliEnv, 'test');
        jsDomWindow.localStorage.setItem(BrowserStorageKeys.moliEnv, 'production');

        adTag.configure(defaultConfig);

        expectEnvironment(adTag, 'test');
      });
    });
  });

  describe('multiple configurations', () => {
    it('should not miss any configuration', () => {
      const adTag = createMoliTag(jsDomWindow);
      adTag.setTargeting('pre', 'configure1');
      adTag.addLabel('pre');
      adTag.configure({
        slots: defaultSlots,
        targeting: {
          keyValues: {
            pre: 'dismiss',
            post: 'dismiss',
            persists: 'available'
          },
          labels: ['pre-existing']
        },
        schain: {
          supplyChainStartNode: dummySupplyChainNode
        }
      });
      adTag.addLabel('post');
      adTag.setTargeting('post', 'configure2');
      const targeting = adTag.getPageTargeting();
      expect(targeting).to.be.ok;
      expect(targeting.labels).to.be.deep.equals(['pre-existing', 'pre', 'post']);
      expect(targeting.keyValues).to.be.deep.equals({
        pre: 'configure1',
        post: 'configure2',
        persists: 'available'
      });
    });
  });

  describe('refreshInfiniteAdSlots()', () => {
    const idOfConfiguredInfiniteSlot = 'my-id';
    const slots = (): AdSlot[] => [
      {
        ...mkAdSlotInDOM(),
        behaviour: { loaded: 'infinite' },
        domId: idOfConfiguredInfiniteSlot
      }
    ];

    it('should refresh a new infinite slot without adding it to the config', async () => {
      const adTag = createMoliTag(jsDomWindow);
      const refreshSpy = sandbox.spy(jsDomWindow.googletag.pubads(), 'refresh');
      const slots: AdSlot[] = [
        ...defaultSlots,
        { ...mkAdSlotInDOM(), behaviour: { loaded: 'infinite' } }
      ];

      await adTag.configure({ ...defaultConfig, slots: slots });

      // the artificial element the new infinite ad slot is rendered into
      const div = jsDomWindow.document.createElement('div');
      div.setAttribute('id', 'infinite-adslot-1');
      jsDomWindow.document.body.append(div);

      await adTag.requestAds();
      await adTag.refreshInfiniteAdSlot('infinite-adslot-1', 'dom-id-2');

      expect(adTag.getState()).to.be.equal('finished');

      // the slot is created from the configured slot on the fly, so the config is left untouched
      expect(adTag.getConfig()?.slots).to.have.length(2);
      expect(adTag.getConfig()?.slots.map(slot => slot.domId)).to.not.include('infinite-adslot-1');

      const refreshedDomIds = refreshSpy
        .getCalls()
        .flatMap(call => (call.args[0] || []).map(slot => slot.getSlotElementId()));
      expect(refreshedDomIds).to.include('infinite-adslot-1');
    });

    it('should refresh the new infinite adslot if given configured slot id is available in the config', async () => {
      const domIdOfNewInfiniteSlot = 'infinite-adslot-1';

      const adTag = createMoliTag(jsDomWindow);
      const refreshSpy = sandbox.spy(jsDomWindow.googletag.pubads(), 'refresh');

      await adTag.configure({ ...defaultConfig, slots: slots() });

      // Add div with domIdOfNewInfiniteSlot to DOM
      const div = jsDomWindow.document.createElement('div');
      div.setAttribute('id', domIdOfNewInfiniteSlot);
      div.setAttribute('class', 'ad-infinite');
      jsDomWindow.document.body.append(div);

      await adTag.refreshInfiniteAdSlot(domIdOfNewInfiniteSlot, idOfConfiguredInfiniteSlot);
      await adTag.requestAds();

      expect(refreshSpy).to.have.been.called;
      const domIds = (refreshSpy.firstCall.args[0] || []).map(slot => slot.getSlotElementId());
      expect(domIds).to.be.deep.eq([domIdOfNewInfiniteSlot]);
    });

    it('should NOT refresh the new infinite adslot if given configured slot id is NOT available in the config', async () => {
      const domIdOfNewInfiniteSlot = 'infinite-adslot-1';
      const idNotInTheConfig = 'my-id-2';

      const adTag = createMoliTag(jsDomWindow);
      const refreshSpy = sandbox.spy(jsDomWindow.googletag.pubads(), 'refresh');

      await adTag.configure({ ...defaultConfig, slots: slots() });

      // Add div with domIdOfNewInfiniteSlot to DOM
      const div = jsDomWindow.document.createElement('div');
      div.setAttribute('id', domIdOfNewInfiniteSlot);
      jsDomWindow.document.body.append(div);

      const response = await adTag.refreshInfiniteAdSlot(domIdOfNewInfiniteSlot, idNotInTheConfig);
      await adTag.requestAds();

      expect(response).to.be.eq('queued');

      expect(refreshSpy).to.have.not.been.called;
    });

    describe('single page application', () => {
      const domIdOfNewInfiniteSlot = 'infinite-adslot-1';
      const idOfConfiguredInfiniteSlot = 'my-id';

      it('should refresh infinite ad slots that were queued while requestAds() was still running', async () => {
        const adTag = createMoliTag(jsDomWindow);
        const refreshSpy = sandbox.spy(jsDomWindow.googletag.pubads(), 'refresh');

        await adTag.configure({
          ...defaultConfig,
          slots: slots(),
          spa: { enabled: true, validateLocation: 'href' }
        });

        // Add div with domIdOfNewInfiniteSlot to DOM
        const div = jsDomWindow.document.createElement('div');
        div.setAttribute('id', domIdOfNewInfiniteSlot);
        div.setAttribute('class', 'ad-infinite');
        jsDomWindow.document.body.append(div);

        // initial requestAds cycle so the ad tag reaches the 'spa-finished' state
        await adTag.requestAds();
        expect(adTag.getState()).to.be.eq('spa-finished');

        // navigate and start the next requestAds cycle without awaiting it, so the ad tag is in the
        // 'spa-requestAds' state while the infinite ad slot is requested - this is what happens when
        // a listing renders an infinite ad slot while the ad tag is still requesting ads
        dom.reconfigure({ url: 'http://localhost/home' });
        const requestAdsPromise = adTag.requestAds();
        expect(adTag.getState()).to.be.eq('spa-requestAds');

        const response = await adTag.refreshInfiniteAdSlot(
          domIdOfNewInfiniteSlot,
          idOfConfiguredInfiniteSlot
        );
        expect(response).to.be.eq('queued');

        await requestAdsPromise;
        // the refresh triggered at the end of the requestAds cycle is not awaited by the cycle
        // itself, so give it a tick to reach googletag
        await new Promise(resolve => setTimeout(resolve, 0));

        // the queued slot must have been refreshed, otherwise it would be dropped when the runtime
        // config is reset and never load an ad

        const refreshedDomIds = refreshSpy
          .getCalls()
          .flatMap(call => (call.args[0] || []).map(slot => slot.getSlotElementId()));
        expect(refreshedDomIds).to.include(domIdOfNewInfiniteSlot);
      });

      describe('with validateLocation: path', () => {
        it('should let refreshAdSlots fn to refresh slots until requestAds is called but prevent requestAds if the path remained the same', async () => {
          const adTag = createMoliTag(jsDomWindow);
          const allowRefreshAdSlotSpy = sandbox.spy(spaModule, 'allowRefreshAdSlot');
          const allowRequestAdsSpy = sandbox.spy(spaModule, 'allowRequestAds');

          await adTag.configure({
            ...defaultConfig,
            slots: slots(),
            spa: { enabled: true, validateLocation: 'path' }
          });
          await adTag.requestAds();

          expect(adTag.getState()).to.be.eq('spa-finished');
          // initial requestAds

          const response = await adTag.refreshInfiniteAdSlot(
            domIdOfNewInfiniteSlot,
            idOfConfiguredInfiniteSlot
          );
          expect(response).to.be.eq('refreshed');

          expect(allowRefreshAdSlotSpy).to.have.been.called;
          expect(allowRequestAdsSpy).to.have.not.been.called;
        });

        it('should refreshInfiniteAdSlot fn refresh slots if requestAds was called & the path has changed', async () => {
          const adTag = createMoliTag(jsDomWindow);
          const allowRefreshAdSlotSpy = sandbox.spy(spaModule, 'allowRefreshAdSlot');

          await adTag.configure({
            ...defaultConfig,
            spa: { enabled: true, validateLocation: 'href' },
            slots: slots()
          });

          expect(adTag.getState()).to.be.eq('configured');

          // navigate to a new path
          dom.reconfigure({
            url: 'http://localhost/home'
          });

          // initial requestAds
          await adTag.requestAds();

          const response = await adTag.refreshInfiniteAdSlot(
            domIdOfNewInfiniteSlot,
            idOfConfiguredInfiniteSlot
          );

          expect(response).to.be.eq('refreshed');
          expect(allowRefreshAdSlotSpy).to.have.been.called;
        });
      });

      describe('with validateLocation: href', () => {
        it('should refreshInfiniteAdSlot fn queue slots until requestAds is called but prevent requestAds if the href remained the same', async () => {
          const adTag = createMoliTag(jsDomWindow);
          const allowRefreshAdSlotSpy = sandbox.spy(spaModule, 'allowRefreshAdSlot');

          await adTag.configure({
            ...defaultConfig,
            slots: slots(),
            spa: { enabled: true, validateLocation: 'href' }
          });

          expect(adTag.getState()).to.be.eq('configured');

          const response = await adTag.refreshInfiniteAdSlot(
            domIdOfNewInfiniteSlot,
            idOfConfiguredInfiniteSlot
          );
          expect(response).to.be.eq('queued');
          await adTag.requestAds();
          expect(allowRefreshAdSlotSpy).to.have.been.called;

          // second requestAds is not allowed
          expect(adTag.requestAds()).to.be.eventually.rejectedWith(
            'You are trying to refresh ads on the same page, which is not allowed. Using href for validation.'
          );
        });

        it('should refreshInfiniteAdSlot fn refresh slots if requestAds was called & the href has changed', async () => {
          const adTag = createMoliTag(jsDomWindow);
          const allowRefreshAdSlotSpy = sandbox.spy(spaModule, 'allowRefreshAdSlot');

          await adTag.configure({
            ...defaultConfig,
            slots: slots(),
            spa: { enabled: true, validateLocation: 'href' }
          });

          expect(adTag.getState()).to.be.eq('configured');

          // initial requestAds
          await adTag.requestAds();

          // navigate to a new path
          dom.reconfigure({
            url: 'http://localhost/?query=1'
          });

          await adTag.requestAds();

          const response = await adTag.refreshInfiniteAdSlot(
            domIdOfNewInfiniteSlot,
            idOfConfiguredInfiniteSlot
          );

          expect(response).to.be.eq('refreshed');
          expect(allowRefreshAdSlotSpy).to.have.been.called;
        });
      });

      describe('with validateLocation: none', () => {
        it('should refreshAdSlots fn queue slots until requestAds is called and NOT to prevent requestAds', async () => {
          const adTag = createMoliTag(jsDomWindow);
          const allowRefreshAdSlotSpy = sandbox.spy(spaModule, 'allowRefreshAdSlot');

          await adTag.configure({
            ...defaultConfig,
            slots: slots(),
            spa: { enabled: true, validateLocation: 'none' }
          });

          expect(adTag.getState()).to.be.eq('configured');

          await adTag.requestAds();

          const response = await adTag.refreshInfiniteAdSlot(
            domIdOfNewInfiniteSlot,
            idOfConfiguredInfiniteSlot
          );

          expect(response).to.be.eq('refreshed');
          expect(allowRefreshAdSlotSpy).to.have.been.called;
        });
      });

      // `refreshAdSlot` and `refreshInfiniteAdSlot` must behave identically in every window in
      // which a call can only be queued. The two APIs diverged twice - once in 'spa-requestAds'
      // (GD-10241) and once in 'spa-finished' after a navigation (GD-10246) - and both times the
      // infinite slot was silently dropped while the regular slot survived. These tests assert the
      // two APIs side by side so a future divergence fails here.
      describe('parity between refreshAdSlot and refreshInfiniteAdSlot', () => {
        const manualSlotDomId = 'manual-adslot';
        const configuredInfiniteSlotDomId = 'configured-infinite-slot';
        const artificialInfiniteSlotDomId = 'artificial-infinite-slot-1';

        const appendDiv = (domId: string): void => {
          const div = jsDomWindow.document.createElement('div');
          div.id = domId;
          jsDomWindow.document.body.appendChild(div);
        };

        const mkSlot = (domId: string, behaviour: AdSlot['behaviour']): AdSlot => {
          appendDiv(domId);
          return {
            domId,
            adUnitPath: `/123/${domId}`,
            sizes: [],
            position: 'in-page',
            sizeConfig: [],
            behaviour
          };
        };

        /**
         * Configures an ad tag with a `manual` and an `infinite` slot and returns everything the
         * tests need to assert which slots actually reached googletag.
         */
        const setup = async (): Promise<{
          adTag: MoliTag;
          loadedDomIds: () => string[];
        }> => {
          const adTag = createMoliTag(jsDomWindow);
          const refreshSpy = sandbox.spy(jsDomWindow.googletag.pubads(), 'refresh');

          const slots = [
            mkSlot(manualSlotDomId, { loaded: 'manual' }),
            mkSlot(configuredInfiniteSlotDomId, { loaded: 'infinite' })
          ];
          // the artificial infinite slot only exists in the DOM - it is copied into the config from
          // the configured infinite slot above
          appendDiv(artificialInfiniteSlotDomId);

          await adTag.configure({
            ...defaultConfig,
            slots,
            spa: { enabled: true, validateLocation: 'path' }
          });

          return {
            adTag,
            loadedDomIds: () =>
              refreshSpy
                .getCalls()
                .flatMap(call => (call.args[0] || []).map(slot => slot.getSlotElementId()))
          };
        };

        // refreshes triggered at the end of a requestAds cycle are not awaited by the cycle itself
        const tick = (): Promise<unknown> => new Promise(resolve => setTimeout(resolve, 0));

        it('should load both slots when they are queued in the configured state', async () => {
          const { adTag, loadedDomIds } = await setup();
          expect(adTag.getState()).to.be.eq('configured');

          expect(await adTag.refreshAdSlot(manualSlotDomId)).to.be.eq('queued');
          expect(
            await adTag.refreshInfiniteAdSlot(
              artificialInfiniteSlotDomId,
              configuredInfiniteSlotDomId
            )
          ).to.be.eq('queued');

          await adTag.requestAds();
          await tick();

          // infinite ad slots are created from the configured slot when they are refreshed, so
          // config.slots is never altered
          expect(adTag.getConfig()?.slots.map(slot => slot.domId)).to.not.include(
            artificialInfiniteSlotDomId
          );
          expect(loadedDomIds()).to.include(manualSlotDomId);
          expect(loadedDomIds()).to.include(artificialInfiniteSlotDomId);
        });

        it('should load both slots when they are queued while requestAds() is still running', async () => {
          const { adTag, loadedDomIds } = await setup();

          // initial cycle so the ad tag reaches the 'spa-finished' state
          await adTag.requestAds();
          expect(adTag.getState()).to.be.eq('spa-finished');

          // navigate and start the next cycle without awaiting it, so both calls arrive while the
          // ad tag is in the 'spa-requestAds' state
          dom.reconfigure({ url: 'http://localhost/page-1' });
          const requestAdsPromise = adTag.requestAds();
          expect(adTag.getState()).to.be.eq('spa-requestAds');

          expect(await adTag.refreshAdSlot(manualSlotDomId)).to.be.eq('queued');
          expect(
            await adTag.refreshInfiniteAdSlot(
              artificialInfiniteSlotDomId,
              configuredInfiniteSlotDomId
            )
          ).to.be.eq('queued');

          await requestAdsPromise;
          await tick();

          // infinite ad slots are created from the configured slot when they are refreshed, so
          // config.slots is never altered
          expect(adTag.getConfig()?.slots.map(slot => slot.domId)).to.not.include(
            artificialInfiniteSlotDomId
          );
          expect(loadedDomIds()).to.include(manualSlotDomId);
          expect(loadedDomIds()).to.include(artificialInfiniteSlotDomId);
        });

        it('should load both slots when they are queued in the spa-finished state after the user navigated', async () => {
          const { adTag, loadedDomIds } = await setup();

          // initial cycle so the ad tag reaches the 'spa-finished' state
          await adTag.requestAds();
          expect(adTag.getState()).to.be.eq('spa-finished');

          // the user navigated, but requestAds() has not been called yet - this is the window in
          // which a SPA delays requestAds() while components are already mounting ad slots
          dom.reconfigure({ url: 'http://localhost/page-1' });

          expect(await adTag.refreshAdSlot(manualSlotDomId)).to.be.eq('queued');
          expect(
            await adTag.refreshInfiniteAdSlot(
              artificialInfiniteSlotDomId,
              configuredInfiniteSlotDomId
            )
          ).to.be.eq('queued');

          await adTag.requestAds();
          await tick();

          // infinite ad slots are created from the configured slot when they are refreshed, so
          // config.slots is never altered
          expect(adTag.getConfig()?.slots.map(slot => slot.domId)).to.not.include(
            artificialInfiniteSlotDomId
          );
          expect(loadedDomIds()).to.include(manualSlotDomId);
          expect(loadedDomIds()).to.include(artificialInfiniteSlotDomId);
        });
      });
    });
  });

  describe('configure', () => {
    it('should call requestAds if config contains requestAds === true', async () => {
      const adTag = createMoliTag(jsDomWindow);
      const result = await adTag.configure({ ...defaultConfig, requestAds: true });
      expect(result).to.be.ok;
      expect(result?.state).to.be.eq('finished');
    });

    it('should not call requestAds if config contains requestAds === undefined', async () => {
      const adTag = createMoliTag(jsDomWindow);
      const result = await adTag.configure({ ...defaultConfig, requestAds: undefined });
      expect(result).to.be.ok;
      expect(result?.state).to.be.eq('configured');
    });

    it('should not call requestAds if config contains requestAds === false', async () => {
      const adTag = createMoliTag(jsDomWindow);
      const result = await adTag.configure({ ...defaultConfig, requestAds: false });
      expect(result).to.be.ok;
      expect(result?.state).to.be.eq('configured');
    });

    it('should configure modules and add steps to pipeline when requestAds is false', async () => {
      const adTag = createMoliTag(jsDomWindow);
      const configureSpy = sandbox.spy();
      const initStepSpy = sandbox.spy();
      const configureStepSpy = sandbox.spy();
      const prepareRequestAdsStepSpy = sandbox.spy();

      const prepareRequestAdsStep = mkPrepareRequestAdsStep(
        'prep-step',
        1,
        prepareRequestAdsStepSpy
      );

      adTag.registerModule({
        name: 'pubstack',
        configKey: 'pubstack',
        moduleType: 'prebid',
        description: 'test-module',
        config__(): Object | null {
          return null;
        },
        configure__: configureSpy,
        initSteps__(): InitStep[] {
          return [initStepSpy];
        },
        configureSteps__(): ConfigureStep[] {
          return [configureStepSpy];
        },
        prepareRequestAdsSteps__(): PrepareRequestAdsStep[] {
          return [prepareRequestAdsStep];
        }
      });

      const configWithModules: MoliConfig = {
        ...defaultConfig,
        modules: { pubstack: { enabled: true, tagId: 'xxxx' } },
        requestAds: false
      };
      const configureResult = await adTag.configure(configWithModules);

      expect(configureResult).to.be.ok;
      expect(configureResult?.state).to.be.eq('configured');
      expect(configureResult?.modules).to.have.length(1);

      // After configure(), modules should not be configured yet when requestAds is false
      expect(configureSpy).to.have.not.been.called;

      // Pipeline steps should not be added yet
      expect(configureResult?.runtimeConfig.adPipelineConfig.initSteps).to.have.length(0);
      expect(configureResult?.runtimeConfig.adPipelineConfig.configureSteps).to.have.length(0);
      expect(configureResult?.runtimeConfig.adPipelineConfig.prepareRequestAdsSteps).to.have.length(
        0
      );

      // Now call requestAds() to trigger module configuration
      const requestAdsResult = await adTag.requestAds();

      expect(requestAdsResult).to.be.ok;
      expect(requestAdsResult?.modules).to.have.length(1);

      // After requestAds(), modules should be configured
      expect(configureSpy).calledOnce;
      expect(configureSpy).calledOnceWithExactly(configWithModules.modules);

      // Pipeline steps should now be added
      expect(requestAdsResult?.runtimeConfig.adPipelineConfig.initSteps).to.have.deep.equals([
        initStepSpy
      ]);
      expect(requestAdsResult?.runtimeConfig.adPipelineConfig.configureSteps).to.have.deep.equals([
        configureStepSpy
      ]);
      expect(
        requestAdsResult?.runtimeConfig.adPipelineConfig.prepareRequestAdsSteps
      ).to.have.deep.equals([prepareRequestAdsStep]);

      // After requestAds() runs the pipeline, these steps should be executed
      expect(initStepSpy).to.have.been.called;
      expect(configureStepSpy).to.have.been.called;
      expect(prepareRequestAdsStepSpy).to.have.been.called;
    });

    it('should configure modules and add steps to pipeline immediately when requestAds is true', async () => {
      const adTag = createMoliTag(jsDomWindow);
      const configureSpy = sandbox.spy();
      const initStepSpy = sandbox.spy();
      const configureStepSpy = sandbox.spy();
      const prepareRequestAdsStepSpy = sandbox.spy();

      const prepareRequestAdsStep = mkPrepareRequestAdsStep(
        'prep-step',
        1,
        prepareRequestAdsStepSpy
      );

      adTag.registerModule({
        name: 'pubstack',
        configKey: 'pubstack',
        moduleType: 'prebid',
        description: 'test-module',
        config__(): Object | null {
          return null;
        },
        configure__: configureSpy,
        initSteps__(): InitStep[] {
          return [initStepSpy];
        },
        configureSteps__(): ConfigureStep[] {
          return [configureStepSpy];
        },
        prepareRequestAdsSteps__(): PrepareRequestAdsStep[] {
          return [prepareRequestAdsStep];
        }
      });

      const configWithModules: MoliConfig = {
        ...defaultConfig,
        modules: { pubstack: { enabled: true, tagId: 'xxxx' } },
        requestAds: true
      };

      // When requestAds is true, configure() should automatically call requestAds()
      const result = await adTag.configure(configWithModules);

      expect(result).to.be.ok;
      expect(result?.state).to.be.eq('finished'); // Should be finished, not configured
      expect(result?.modules).to.have.length(1);

      // Modules should be configured immediately since requestAds was called
      expect(configureSpy).calledOnce;
      expect(configureSpy).calledOnceWithExactly(configWithModules.modules);

      // Pipeline steps should be added immediately
      expect(result?.runtimeConfig.adPipelineConfig.initSteps).to.have.deep.equals([initStepSpy]);
      expect(result?.runtimeConfig.adPipelineConfig.configureSteps).to.have.deep.equals([
        configureStepSpy
      ]);
      expect(result?.runtimeConfig.adPipelineConfig.prepareRequestAdsSteps).to.have.deep.equals([
        prepareRequestAdsStep
      ]);

      // When requestAds is true, configure() automatically calls requestAds() which executes the pipeline
      expect(initStepSpy).to.have.been.called;
      expect(configureStepSpy).to.have.been.called;
      expect(prepareRequestAdsStepSpy).to.have.been.called;
    });

    describe('labelConditions', () => {
      it('should configure module when labelConditions are not specified', async () => {
        const adTag = createMoliTag(jsDomWindow);
        const configureSpy = sandbox.spy();

        adTag.registerModule({
          name: 'pubstack',
          configKey: 'pubstack',
          moduleType: 'prebid',
          description: 'test-module',
          config__(): Object | null {
            return null;
          },
          configure__: configureSpy,
          initSteps__(): InitStep[] {
            return [];
          },
          configureSteps__(): ConfigureStep[] {
            return [];
          },
          prepareRequestAdsSteps__(): PrepareRequestAdsStep[] {
            return [];
          }
        });

        const configWithModules: MoliConfig = {
          ...defaultConfig,
          modules: { pubstack: { enabled: true, tagId: '123' } },
          requestAds: false
        };

        await adTag.configure(configWithModules);
        await adTag.requestAds();

        expect(configureSpy).calledOnce;
      });

      it('should configure module when required labels of labelAll rule is present', async () => {
        const adTag = createMoliTag(jsDomWindow);
        const configureSpy = sandbox.spy();

        // Add the required labels before configuration
        adTag.addLabel('test-label-1');
        adTag.addLabel('test-label-2');

        adTag.registerModule({
          name: 'pubstack',
          configKey: 'pubstack',
          moduleType: 'prebid',
          description: 'test-module',
          config__(): Object | null {
            return null;
          },
          configure__: configureSpy,
          initSteps__(): InitStep[] {
            return [];
          },
          configureSteps__(): ConfigureStep[] {
            return [];
          },
          prepareRequestAdsSteps__(): PrepareRequestAdsStep[] {
            return [];
          }
        });

        const configWithModules: MoliConfig = {
          ...defaultConfig,
          modules: {
            pubstack: {
              tagId: '123',
              enabled: true,
              labelCondition: { labelAll: ['test-label-1', 'test-label-2'] }
            }
          },
          requestAds: false
        };

        await adTag.configure(configWithModules);
        await adTag.requestAds();

        expect(configureSpy).calledOnce;
      });

      it('should not configure module when required label in labelAll rule is missing', async () => {
        const adTag = createMoliTag(jsDomWindow);
        const configureSpy = sandbox.spy();

        adTag.registerModule({
          name: 'pubstack',
          configKey: 'pubstack',
          moduleType: 'prebid',
          description: 'test-module',
          config__(): Object | null {
            return null;
          },
          configure__: configureSpy,
          initSteps__(): InitStep[] {
            return [];
          },
          configureSteps__(): ConfigureStep[] {
            return [];
          },
          prepareRequestAdsSteps__(): PrepareRequestAdsStep[] {
            return [];
          }
        });

        const configWithModules: MoliConfig = {
          ...defaultConfig,
          modules: {
            pubstack: {
              tagId: '123',
              enabled: true,
              labelCondition: { labelAll: ['test-label'] }
            }
          },
          requestAds: false
        };

        await adTag.configure(configWithModules);
        await adTag.requestAds();

        expect(configureSpy).to.have.not.been.called;
      });

      it('should not configure module when label in labelNone rule is present', async () => {
        const adTag = createMoliTag(jsDomWindow);
        const configureSpy = sandbox.spy();

        adTag.addLabel('test-label');

        adTag.registerModule({
          name: 'pubstack',
          configKey: 'pubstack',
          moduleType: 'prebid',
          description: 'test-module',
          config__(): Object | null {
            return null;
          },
          configure__: configureSpy,
          initSteps__(): InitStep[] {
            return [];
          },
          configureSteps__(): ConfigureStep[] {
            return [];
          },
          prepareRequestAdsSteps__(): PrepareRequestAdsStep[] {
            return [];
          }
        });

        const configWithModules: MoliConfig = {
          ...defaultConfig,
          modules: {
            pubstack: {
              tagId: '123',
              enabled: true,
              labelCondition: { labelNone: ['test-label'] }
            }
          },
          requestAds: false
        };

        await adTag.configure(configWithModules);
        await adTag.requestAds();

        expect(configureSpy).to.have.not.been.called;
      });

      it('should configure module when one required labels of labelAny rule is present', async () => {
        const adTag = createMoliTag(jsDomWindow);
        const configureSpy = sandbox.spy();

        // Add the required label before configuration
        adTag.addLabel('test-label-1');

        adTag.registerModule({
          name: 'pubstack',
          configKey: 'pubstack',
          moduleType: 'prebid',
          description: 'test-module',
          config__(): Object | null {
            return null;
          },
          configure__: configureSpy,
          initSteps__(): InitStep[] {
            return [];
          },
          configureSteps__(): ConfigureStep[] {
            return [];
          },
          prepareRequestAdsSteps__(): PrepareRequestAdsStep[] {
            return [];
          }
        });

        const configWithModules: MoliConfig = {
          ...defaultConfig,
          modules: {
            pubstack: {
              tagId: '123',
              enabled: true,
              labelCondition: { labelAny: ['test-label-1', 'test-label-2'] }
            }
          },
          requestAds: false
        };

        await adTag.configure(configWithModules);
        await adTag.requestAds();

        expect(configureSpy).calledOnce;
      });

      it('should configure module when label is added after configuration but before requestAds', async () => {
        const adTag = createMoliTag(jsDomWindow);
        const configureSpy = sandbox.spy();

        adTag.registerModule({
          name: 'pubstack',
          configKey: 'pubstack',
          moduleType: 'prebid',
          description: 'test-module',
          config__(): Object | null {
            return null;
          },
          configure__: configureSpy,
          initSteps__(): InitStep[] {
            return [];
          },
          configureSteps__(): ConfigureStep[] {
            return [];
          },
          prepareRequestAdsSteps__(): PrepareRequestAdsStep[] {
            return [];
          }
        });

        const configWithModules: MoliConfig = {
          ...defaultConfig,
          modules: {
            pubstack: {
              tagId: '123',
              enabled: true,
              labelCondition: { labelAll: ['test-label'] }
            }
          },
          requestAds: false
        };

        await adTag.configure(configWithModules);

        // Add the label after configure but before requestAds
        adTag.addLabel('test-label');

        await adTag.requestAds();

        expect(configureSpy).calledOnce;
      });

      it('should handle multiple modules with different label conditions', async () => {
        const adTag = createMoliTag(jsDomWindow);
        const configureSpyA = sandbox.spy();
        const configureSpyB = sandbox.spy();
        const configureSpyC = sandbox.spy();

        // Add only one of the required labels
        adTag.addLabel('label-a');

        adTag.registerModule({
          name: 'pubstack',
          configKey: 'pubstack',
          moduleType: 'prebid',
          description: 'module-a',
          config__(): Object | null {
            return null;
          },
          configure__: configureSpyA,
          initSteps__(): InitStep[] {
            return [];
          },
          configureSteps__(): ConfigureStep[] {
            return [];
          },
          prepareRequestAdsSteps__(): PrepareRequestAdsStep[] {
            return [];
          }
        });

        adTag.registerModule({
          name: 'geoedge',
          configKey: 'geoedge',
          moduleType: 'prebid',
          description: 'module-b',
          config__(): Object | null {
            return null;
          },
          configure__: configureSpyB,
          initSteps__(): InitStep[] {
            return [];
          },
          configureSteps__(): ConfigureStep[] {
            return [];
          },
          prepareRequestAdsSteps__(): PrepareRequestAdsStep[] {
            return [];
          }
        });

        adTag.registerModule({
          name: 'confiant',
          configKey: 'confiant',
          moduleType: 'prebid',
          description: 'module-c',
          config__(): Object | null {
            return null;
          },
          configure__: configureSpyC,
          initSteps__(): InitStep[] {
            return [];
          },
          configureSteps__(): ConfigureStep[] {
            return [];
          },
          prepareRequestAdsSteps__(): PrepareRequestAdsStep[] {
            return [];
          }
        });

        const configWithModules: MoliConfig = {
          ...defaultConfig,
          modules: {
            pubstack: {
              tagId: '123',
              enabled: true,
              labelCondition: { labelAll: ['label-a'] }
            },
            geoedge: {
              key: 'abc',
              enabled: true,
              labelCondition: { labelAll: ['label-b'] }
            },
            confiant: {
              assetUrl: 'https://test.confiant.com/guard.js',
              enabled: true
              // No activatedByLabel - should always configure
            }
          },
          requestAds: false
        };

        await adTag.configure(configWithModules);
        await adTag.requestAds();

        // module-a should be configured (has required label)
        expect(configureSpyA).calledOnce;

        // module-b should not be configured (missing required label)
        expect(configureSpyB).to.have.not.been.called;

        // module-c should be configured (no label requirement)
        expect(configureSpyC).calledOnce;
      });
    });

    describe('config overrides', () => {
      const registerPubstack = (adTag: ReturnType<typeof createMoliTag>) => {
        const configureSpy = sandbox.spy();
        adTag.registerModule({
          name: 'pubstack',
          configKey: 'pubstack',
          moduleType: 'prebid',
          description: 'test-module',
          config__(): Object | null {
            return null;
          },
          configure__: configureSpy,
          initSteps__(): InitStep[] {
            return [];
          },
          configureSteps__(): ConfigureStep[] {
            return [];
          },
          prepareRequestAdsSteps__(): PrepareRequestAdsStep[] {
            return [];
          }
        });
        return configureSpy;
      };

      it('should use the first matching override and fully replace the default config', async () => {
        const adTag = createMoliTag(jsDomWindow);
        const configureSpy = registerPubstack(adTag);

        adTag.addLabel('article');

        const configWithModules: MoliConfig = {
          ...defaultConfig,
          modules: {
            pubstack: {
              tagId: 'default',
              enabled: true,
              overrides: [
                { labelAll: ['article'], config: { tagId: 'article', enabled: true } },
                { labelAny: ['video'], config: { tagId: 'video', enabled: true } }
              ]
            }
          },
          requestAds: false
        };

        await adTag.configure(configWithModules);
        await adTag.requestAds();

        expect(configureSpy).calledOnce;
        const resolved = configureSpy.firstCall.args[0].pubstack;
        expect(resolved).to.deep.equal({ tagId: 'article', enabled: true });
        expect(resolved).to.not.have.property('overrides');
      });

      it('should pick the first override when several conditions match', async () => {
        const adTag = createMoliTag(jsDomWindow);
        const configureSpy = registerPubstack(adTag);

        adTag.addLabel('article');
        adTag.addLabel('video');

        const configWithModules: MoliConfig = {
          ...defaultConfig,
          modules: {
            pubstack: {
              tagId: 'default',
              enabled: true,
              overrides: [
                { labelAny: ['video'], config: { tagId: 'video', enabled: true } },
                { labelAll: ['article'], config: { tagId: 'article', enabled: true } }
              ]
            }
          },
          requestAds: false
        };

        await adTag.configure(configWithModules);
        await adTag.requestAds();

        expect(configureSpy.firstCall.args[0].pubstack.tagId).to.equal('video');
      });

      it('should fall back to the default config when no override matches', async () => {
        const adTag = createMoliTag(jsDomWindow);
        const configureSpy = registerPubstack(adTag);

        const configWithModules: MoliConfig = {
          ...defaultConfig,
          modules: {
            pubstack: {
              tagId: 'default',
              enabled: true,
              overrides: [{ labelAll: ['article'], config: { tagId: 'article', enabled: true } }]
            }
          },
          requestAds: false
        };

        await adTag.configure(configWithModules);
        await adTag.requestAds();

        expect(configureSpy).calledOnce;
        const resolved = configureSpy.firstCall.args[0].pubstack;
        expect(resolved.tagId).to.equal('default');
        expect(resolved).to.not.have.property('overrides');
      });

      it('should apply the activation gate to the resolved override config (enabled: false disables)', async () => {
        const adTag = createMoliTag(jsDomWindow);
        const configureSpy = registerPubstack(adTag);

        adTag.addLabel('no-module');

        const configWithModules: MoliConfig = {
          ...defaultConfig,
          modules: {
            pubstack: {
              tagId: 'default',
              enabled: true,
              overrides: [{ labelAny: ['no-module'], config: { tagId: 'off', enabled: false } }]
            }
          },
          requestAds: false
        };

        await adTag.configure(configWithModules);
        await adTag.requestAds();

        // the module still gets configured; the resolved config carries enabled: false so the
        // module disables itself internally
        expect(configureSpy).calledOnce;
        const resolved = configureSpy.firstCall.args[0].pubstack;
        expect(resolved.enabled).to.be.false;
        expect(resolved.tagId).to.equal('off');
      });

      it('should log that the module is disabled when the resolved config has enabled: false', async () => {
        const adTag = createMoliTag(jsDomWindow);
        const configureSpy = registerPubstack(adTag);
        const logger = newNoopLogger();
        const debugLogSpy = sandbox.spy(logger, 'debug');

        adTag.setLogger(logger);
        adTag.addLabel('no-module');

        const configWithModules: MoliConfig = {
          ...defaultConfig,
          modules: {
            pubstack: {
              tagId: 'default',
              enabled: true,
              overrides: [{ labelAny: ['no-module'], config: { tagId: 'off', enabled: false } }]
            }
          },
          requestAds: false
        };

        await adTag.configure(configWithModules);
        await adTag.requestAds();

        expect(configureSpy).calledOnce;
        expect(debugLogSpy).to.have.been.calledWithMatch(
          'MoliGlobal',
          'configure prebid module pubstack',
          'module is disabled'
        );
      });

      it('should skip configuration when the resolved override config fails its labelCondition gate', async () => {
        const adTag = createMoliTag(jsDomWindow);
        const configureSpy = registerPubstack(adTag);

        adTag.addLabel('article');

        const configWithModules: MoliConfig = {
          ...defaultConfig,
          modules: {
            pubstack: {
              tagId: 'default',
              enabled: true,
              overrides: [
                {
                  labelAll: ['article'],
                  // gate on the resolved config that can never be met -> module skipped
                  config: {
                    tagId: 'article',
                    enabled: true,
                    labelCondition: { labelAll: ['missing'] }
                  }
                }
              ]
            }
          },
          requestAds: false
        };

        await adTag.configure(configWithModules);
        await adTag.requestAds();

        expect(configureSpy).to.have.not.been.called;
      });
    });
  });

  describe('requestAds', () => {
    describe('configurable state', () => {
      it('should add localhost as domain label in config', async () => {
        const adTag = createMoliTag(jsDomWindow);
        await adTag.requestAds();
        await adTag.configure(newEmptyConfig());
        const targeting = adTag.getPageTargeting();
        const labels = targeting?.labels;
        expect(labels).to.be.ok;
        expect(labels).to.contain.oneOf(['localhost']);
      });

      it('should add apexDomain as domain label in config', async () => {
        dom.reconfigure({
          url: 'https://example.com'
        });
        const adTag = createMoliTag(jsDomWindow);
        await adTag.requestAds();
        await adTag.configure(newEmptyConfig());
        const targeting = adTag.getPageTargeting();
        expect(targeting.labels).to.be.ok;
        expect(targeting.labels).to.contain.oneOf(['example.com']);
      });
    });

    describe('configured state', () => {
      it('should add ABtest targeting', async () => {
        const adTag = createMoliTag(jsDomWindow);
        await adTag.configure(newEmptyConfig());
        await adTag.requestAds();
        const targeting = adTag.getPageTargeting();
        expect(targeting.keyValues).to.be.ok;
        expect(targeting.keyValues.ABtest).to.be.ok;
      });

      it('should localhost as domain label in config', async () => {
        const adTag = createMoliTag(jsDomWindow);
        await adTag.configure(newEmptyConfig());
        await adTag.requestAds();
        const targeting = adTag.getPageTargeting();
        expect(targeting.labels).to.contain.oneOf(['localhost']);
      });

      it('should add top private domain as domain label in config', async () => {
        dom.reconfigure({
          url: 'https://example.com'
        });
        const adTag = createMoliTag(jsDomWindow);
        await adTag.configure(newEmptyConfig());
        await adTag.requestAds();
        const targeting = adTag.getPageTargeting();
        expect(targeting.labels).to.contain.oneOf(['example.com']);
      });

      it('should add top private domain as domain label from config', async () => {
        dom.reconfigure({
          url: 'https://example.com'
        });
        const adTag = createMoliTag(jsDomWindow);
        await adTag.configure({ ...newEmptyConfig(), domain: 'sub.example.com' });
        await adTag.requestAds();
        const targeting = adTag.getPageTargeting();
        expect(targeting.labels).to.contain.oneOf(['sub.example.com']);
      });
    });

    describe('single page application', () => {
      it('should keep the prebidBidsBackHandler if set by a module', async () => {
        const adTag = createMoliTag(jsDomWindow);
        const prebidBidsBackHandler = sandbox.spy();
        adTag.registerModule({
          name: 'pubstack',
          configKey: 'pubstack',
          moduleType: 'prebid',
          description: 'test-module',
          config__(): Object | null {
            return null;
          },
          configure__(): void {
            return;
          },
          initSteps__(): InitStep[] {
            return [];
          },
          configureSteps__(): ConfigureStep[] {
            return [];
          },
          prepareRequestAdsSteps__(): PrepareRequestAdsStep[] {
            return [];
          },
          prebidBidsBackHandler__(): MoliRuntime.PrebidBidsBackHandler[] {
            return [prebidBidsBackHandler];
          }
        });

        await adTag.configure({
          ...defaultConfig,
          spa: { enabled: true, validateLocation: 'href' },
          modules: {
            pubstack: { enabled: true, tagId: 'test-tag-id' }
          }
        });
        await adTag.requestAds();

        // Modules are configured during requestAds(), so prebidBidsBackHandler is available after requestAds()
        expect(adTag.getRuntimeConfig().adPipelineConfig.prebidBidsBackHandler[0]).to.be.equal(
          prebidBidsBackHandler
        );

        dom.reconfigure({
          url: 'https://example.com/foo'
        });

        // should still be available after next requestAds
        await adTag.requestAds();
        expect(adTag.getRuntimeConfig().adPipelineConfig.prebidBidsBackHandler[0]).to.be.equal(
          prebidBidsBackHandler
        );
      });
    });
  });
});
