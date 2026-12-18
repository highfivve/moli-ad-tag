import { prebidjs } from './prebidjs';
import { SupplyChainObject } from './supplyChainObject';
import { apstag } from './apstag';
import { MoliRuntime } from './moliRuntime';
import { EmetriqAdditionalIdentifier, EmetriqParams, EmetriqCustomParam } from './emetriq';
import { googletag } from './googletag';
import { LabelCondition } from 'ad-tag/ads/labelConfigService';
import {
  CUSTOM_ANCHOR_BOTTOM_FORMAT,
  CUSTOM_ANCHOR_TOP_FORMAT,
  CUSTOM_INTERSTITIAL_FORMAT
} from 'ad-tag/ads/keyValues';

/**
 * Type for a device where Moli could possibly be run on.
 * Web mostly uses mobile or desktop the device.
 *
 * We also support android and ios for 'wrapper apps' that use a webview to display the content.
 *
 */
export type Device = 'mobile' | 'desktop' | 'android' | 'ios';

export type AdServer = 'gam' | 'prebidjs';

/**
 * ## Production
 *
 * The production environment enables all requests to DFP / Prebid / A9
 * and other 3rd party module the ad tag may provide.
 *
 * This environment needs to be set if the ad tag should be used live.
 *
 * ## Test
 *
 * The test environment disables all calls to external services and instead
 * renders placeholder in all available ad slots.
 *
 * This environment is recommended for early testing to get some visual feedback.
 *
 */
export type Environment = 'production' | 'test';

/**
 * Add targeting information from the ad tag. Usually these are static values.
 * Dynamic values should be added via the MoliTag API `setTargeting(key, value)` or `addLabel(label)`.
 */

export type AdUnitPathVariables = {
  readonly [key: string]: string;
};

export interface AdSlot {
  /** id for the ad slot element */
  readonly domId: string;

  /** dfp adUnit path for this slot */
  readonly adUnitPath: string;

  /** the sizes for this ad slot */
  readonly sizes: googleAdManager.SlotSize[];

  /** the position of the ad slot */
  readonly position: gpt.Position;

  /** configure how and when the slot should be loaded */
  readonly behaviour: behaviour.SlotLoading;

  /**
   * Conditionally select the ad unit based on labels.
   * Labels are supplied by the sizeConfig object in the top level moli configuration.
   *
   * The API and behaviour matches the prebid API.
   * - [Configure-Responsive-Ads](https://prebid.org/dev-docs/publisher-api-reference.html#setConfig-Configure-Responsive-Ads)
   * - [Conditional Ad Units](https://prebid.org/dev-docs/conditional-ad-units.html)
   * - [Size Mapping](https://prebid.org/dev-docs/examples/size-mapping.html)
   */
  readonly labelAny?: string[];
  readonly labelAll?: string[];

  /**
   * Size configuration to support "responsive" ads.
   *
   * The implementation matches the prebid.js specification for responsive ads.
   * However, this information is not passed to prebid. The ad tag already takes
   * care of filtering sizes.
   *
   * @see [prebid configure responsive ads](https://docs.prebid.org/dev-docs/publisher-api-reference/setConfig.html#setConfig-Configure-Responsive-Ads)
   */
  readonly sizeConfig: sizeConfigs.SizeConfigEntry[];

  /**
   * Supplementary gpt configuration.
   * Gpt is always configured, regardless of the existence of this configuration.
   */
  readonly gpt?: googletag.GptSlotSettingsConfig & gpt.GptAdSlotConfig;

  /** an optional prebid configuration if this ad slot can also be used by prebid SSPs */
  readonly prebid?: headerbidding.PrebidAdSlotConfigProvider;

  /** optional a9 configuration if this ad slot can also be used by a9 */
  readonly a9?: headerbidding.A9AdSlotConfig;
}

export type MoliConfigVersion = {
  /**
   * The version number
   */
  readonly versionNumber: number;

  /** Optional AB-test variant.
   * Is defined when the moliConfig version belongs to an A/B test variant. Otherwise it's the main variant */
  readonly versionVariant?: string;

  /**
   * The version identifier including the variant if present. e.g. "1" or "1_a"
   */
  readonly identifier: string;
};

/*
 * Parameters to configure the resolve function
 */
export type ResolveAdUnitPathOptions = {
  /**
   * If set to true then the networkChildId will be removed from the ad unit path.
   * E.g.
   *
   * ```
   * /123,456/content_1`
   * ```
   *
   *
   *
   * ```
   * /123/content_1`
   * ```
   *
   * default: `false`
   */
  readonly removeNetworkChildId?: boolean;
};

export namespace spa {
  /**
   * Default cleanup behaviour for single page applications.
   * All slots are being destroyed on navigation.
   */
  export interface SinglePageAppCleanupConfigAll {
    readonly slots: 'all';
  }

  /**
   * This cleanup configuration destroys only the ad slots that are requested after navigation.
   * Replacement for the old `destroyAllAdSlots` setting.
   *
   * It allows publishers to keep all ad slots alive on navigation and only destroy the ones
   * that are requested.
   *
   * Use with caution and test properly.
   *
   * ## Use cases
   *
   * This setting can be used for publishers that have more "static" ad slots, like
   * mobile sticky, footer ad or skyscraper that should not be destroyed on every page navigation
   * and that have users that navigation a lot on the page, e.g. swiping through images or profiles.
   * With this setting the more persistent ad slots are refreshed through ad reload or timed by the
   * publisher, while other content positions are refreshed on navigation.
   */
  export interface SinglePageAppCleanupConfigRequested {
    readonly slots: 'requested';
  }

  /**
   * This cleanup configuration allows publishers to select which ad slots should not be destroyed
   * on navigation. Currently only the `excluded` option is supported, which means that all ad slots
   * are destroyed on navigation, except the ones listed in `slotIds`.
   *
   * ## Use cases
   *
   * There are a couple of use cases for this setting.
   *
   * ### Static out-of-content ad slots
   *
   * Sidebars or sticky footers that are always present are handled by the regular ad reload.
   * Especially if the user navigates a lot on the page, e.g. swiping through images or profiles,
   * this leads to a better user experience and advertiser performance as ad refreshing is less frequent.
   *
   * ### Render on navigation slots like interstitials
   *
   * Certain slots are rendered on navigation, e.g. interstitials that are shown on navigation.
   * Those slots should not be destroyed on navigation, to be able to render them properly.
   */
  export interface SinglePageAppCleanupConfigSelected {
    /**
     * excluded: a list of ad slots that should not be destroyed on navigation.
     *
     * Note: This might be extended the future to support including only certain slots.
     */
    readonly slots: 'excluded';
    /**
     * A list of ad slot IDs that should not be destroyed on navigation.
     */
    readonly slotIds: string[];
  }

  export type SinglePageAppCleanupConfig =
    | SinglePageAppCleanupConfigAll
    | SinglePageAppCleanupConfigRequested
    | SinglePageAppCleanupConfigSelected;
  /**
   * Additional configuration for single page application publishers.
   */
  export interface SinglePageAppConfig {
    /**
     * Set to true if this publisher has a single page application.
     */
    readonly enabled: boolean;

    /**
     * Defines the cleanup behaviour on navigation.
     */
    readonly cleanup?: SinglePageAppCleanupConfig;

    /**
     * If set to `false`, `requestAds` will not destroy all existing ad slots,
     * but only the ones being requested.
     *
     * Use with caution and test properly.
     *
     * ## Use cases
     *
     * This setting can be used for publishers that have more "static" ad slots, like
     * mobile sticky, footer ad or skyscraper that should not be destroyed on every page navigation
     * and that have users that navigation a lot on the page, e.g. swiping through images or profiles.
     * With this setting the more persistent ad slots are refreshed through ad reload or timed by the
     * publisher, while other content positions are refreshed on navigation.
     *
     * @default true
     * @deprecated use the cleanup configuration instead.
     */
    readonly destroyAllAdSlots?: boolean;

    /**
     * If set to `href`
     * - the ad tag will only allow one `requestAds` call per `href`
     * - requires `moli.requestAds()` to be called once per page, otherwise `moli.refreshAdSlot` will queue calls
     *
     * All available options are:
     * - `href` - the ad tag will only allow one `requestAds` call per `href`
     * - `path` - the ad tag will only allow one `requestAds` call per `path`
     * - `none` - the ad tag will allow multiple `requestAds` calls
     *
     * ## Use cases
     *
     * The default is `true` to ensure that subsequent `refreshAdSlot` calls are queued and not executed, if the URL
     * has already changed. This ensures that the `requestAds()` call has cleaned up all ad slots and state before
     * loading new ones.
     *
     * However, there are publishers that change the URL, e.g. for putting filter settings into the query and do not
     * call `moli.requestAds()`, because that's not a page change.
     *
     * @default true
     */
    readonly validateLocation: 'href' | 'path' | 'none';
  }
}

export namespace sizeConfigs {
  /**
   * ## SizeConfig entry
   *
   * Configure sizes based on media queries for a single `IAdSlot`.
   *
   * This is the most complex part of a publisher ad tag setup. The size config defines
   *
   * - if an ad slot is loaded
   * - what sizes are requested
   *
   * This slot only supports the `mediaQuery` and `sizesSupported` property.
   * `labels` can only be defined globally as these can and should always be unique,
   * while the `sizesSupported` may overlap due to overlapping media queries.
   *
   * Example for overlapping configuration:
   *
   * ```typescript
   * [{
   *   // mobile devices support a medium rectangle
   *   mediaQuery: (max-width: 767px),
   *   sizesSupported: [[300,250]]
   * }, {
   *   // desktop sidebar supports medium rectangle
   *   mediaQuery: (min-width: 768px),g
   *   sizesSupported: [[300,250]]
   * }]<
   * ```
   *
   * This result in `[[300,250]]` being always supported, which may not be something you want.
   *
   * ### Using labels
   *
   * If you have the same slot on different page types with a different layout you can differentation size configs
   * via two properites
   *
   * - `labelAll` - all labels need to be present if this size config should be applied
   * - `labelNone` - none of the labels must be present if this size config should be applied
   *
   * ```typescript
   * [{
   *   // mobile devices support a medium rectangle
   *   mediaQuery: (max-width: 767px),
   *   labelAll: ['homepage'],
   *   sizesSupported: [[728,90]]
   * }, {
   *   // desktop sidebar supports medium rectangle
   *   mediaQuery: (min-width: 768px)
   *   labelNone: ['homepage']
   *   sizesSupported: [[728,90], [900,250]]
   * }]
   * ```
   *
   * ## Prebid API
   *
   * The API is identical to the Prebid size config feature. However, we do not pass the
   * size config down to prebid as we already apply the logic at a higher level. We only
   * pass the `labels` to the`requestBids({ labels })` call. Sizes are already filtered.
   *
   *
   * @see [Configure-Responsive-Ads](https://prebid.org/dev-docs/publisher-api-reference.html#setConfig-Configure-Responsive-Ads)
   * @see [Conditional Ad Units](https://prebid.org/dev-docs/conditional-ad-units.html)
   * @see [Size Mapping](https://prebid.org/dev-docs/examples/size-mapping.html)
   * @see [requestBids with labels](https://prebid.org/dev-docs/publisher-api-reference.html#module_pbjs.requestBids)
   */
  export interface SizeConfigEntry<Label = string> {
    /** media query that must match if the sizes are applicable */
    readonly mediaQuery: string;

    /** optional array of labels. All labels must be present if the sizes should be applied */
    readonly labelAll?: Label[];

    /** optional array of labels. All labels must **not** be present if the sizes should be applied */
    readonly labelNone?: Label[];

    /** static sizes that are support if the media query matches */
    readonly sizesSupported: googleAdManager.SlotSize[];
  }

  export interface LabelSizeConfigEntry {
    /** media query that must match if the labels are applicable */
    readonly mediaQuery: string;

    /** labels that are available if the media query matches */
    readonly labelsSupported: string[];
  }
}

/** consent configuration namespace */
export namespace consent {
  /**
   * Configuration additional consent configuration
   */
  export interface ConsentConfig {
    /**
     * Disables consent handling the ad tag. This has a handful of use cases
     *
     * 1. Debugging and testing, when the CMP has issues
     * 2. Disable for regions without data privacy legislation
     *
     * When disabled, moli will provide default values for
     *
     * * the `tcData` object in the ad request context. `gdprApplies` will be `0`
     */
    readonly enabled?: boolean;

    /**
     * If set to `true` ad requests will be aborted when there's only
     * legitimate interest established for at least one purpose.
     */
    readonly disableLegitimateInterest?: boolean;

    /**
     * If set to `false`, standard `gpt.js` will be loaded and not privacy configuration is set.
     *
     * From the google documentation examples
     *
     * > In order to manually control limited, you must load GPT from the limited ads URL. The version of GPT served
     * > from this URL contains additional safeguards against accessing client-side storage by default. To accomplish
     * > this, certain library operations are delayed until after the first call to display(), leading to a slight
     * > decrease in performance compared to the standard version of GPT.
     *
     * @default `true`
     * @see https://support.google.com/admanager/answer/9805023
     * @see https://developers.google.com/publisher-tag/samples/display-limited-ad?hl=en
     * @see https://developers.google.com/publisher-tag/reference?hl=de#googletag.PrivacySettingsConfig_nonPersonalizedAds
     */
    readonly useLimitedAds?: boolean;
  }
}

export namespace googleAdManager {
  export type SlotSize = [number, number] | 'fluid';

  /**
   * The raw value carried by GAM's `format` (`f`) key-value targeting on a live ad slot -
   * readable synchronously off any slot via `slot.getTargeting(formatKey)`. Either GPT's own
   * `OutOfPageFormat` enum-as-string (the slot was defined as a native GAM out-of-page format,
   * e.g. `defineOutOfPageSlot`), or one of moli's custom sentinel constants (the same Position
   * instead rendered through moli's own custom/prebid-backed path, e.g. an Anchor Ad on the `c`
   * channel). See `ads/keyValues.ts` for the constants.
   */
  export type FormatTargetingValue =
    | `${googletag.enums.OutOfPageFormat}`
    | typeof CUSTOM_INTERSTITIAL_FORMAT
    | typeof CUSTOM_ANCHOR_BOTTOM_FORMAT
    | typeof CUSTOM_ANCHOR_TOP_FORMAT;

  /**
   * KeyValue map. Last insert wins.
   */
  export interface KeyValueMap {
    [key: string]: string | string[] | undefined;
  }

  export interface GeoConfig {
    /**
     * ISO 3166-1 alpha-2 country code (e.g. `"DE"`, `"US"`).
     * If omitted, the country is detected from the browser timezone.
     */
    readonly country?: string;
    /**
     * Continent label (e.g. `"europe"`, `"america"`).
     * If omitted, the continent is detected from the browser timezone.
     */
    readonly continent?: string;
  }

  export interface Targeting {
    /** static or supplied key-values */
    readonly keyValues: KeyValueMap;

    /**
     * A list of key-value keys that should not be sent to the ad manager.
     * This setting is not yet configurable via API as this should be static
     * and defined in the ad tag.
     */
    readonly adManagerExcludes?: string[];

    /**
     * Static OpenRTB 2.6 first party data describing the page and its content.
     *
     * This is moli's channel for page content - the article headline, the author, the content
     * language. Each field has a standard, named home in the ORTB spec, so partners receive it
     * labelled instead of as an anonymous key-value. Page content does **not** belong in
     * `keyValues`: `adManagerExcludes` only gates the Google Ad Manager path, while the adex,
     * emetriq and roqad modules merge key-values without honouring it.
     *
     * Publishers supply the per-page values at runtime via `moli.setConfig({ ortb2 })`. The
     * static half here and the runtime half are deep merged - with arrays concatenated and the
     * runtime half winning on scalars - and read back through `moli.getPageTargeting().ortb2`.
     * The runtime half is reset on each single-page-app `requestAds()` call, exactly like
     * `keyValues`.
     *
     * @example
     * ```typescript
     * targeting: {
     *   keyValues: {},
     *   ortb2: {
     *     site: {
     *       cat: ['IAB1'],
     *       content: { language: 'de' }
     *     }
     *   }
     * }
     * ```
     *
     * @see docs/adr/0016-ortb2-is-the-page-content-channel.md
     */
    readonly ortb2?: prebidjs.firstpartydata.PrebidFirstPartyData;

    /** additional labels. Added in addition to the ones created by the sizeConfig. */
    readonly labels?: string[];

    /** ad unit path variables */
    readonly adUnitPathVariables?: AdUnitPathVariables;

    /**
     * Optional geo configuration. Country and continent are added as labels for targeting, and
     * the country is sent to partners that ask for it (the `roqad` module's `ctry` parameter).
     *
     * If not set, both values are detected from the browser timezone. How a partially set
     * config falls back to detection is up to the consumer: label resolution falls back as a
     * whole object, the `roqad` module falls back per field.
     *
     * @see docs/adr/0015-roqad-resolves-geo-locally-with-per-field-precedence.md
     */
    readonly geo?: GeoConfig;

    /**
     * Publisher/page-level ad density setting, in the range 1-10 (no 0).
     *
     * Purely a targeting signal — moli does not interpret the value itself. It is emitted
     * as cumulative `av1..avN` labels for ad ops to build GAM line-item rules against.
     *
     * If not set, no `av*` labels are emitted and no default is assumed.
     */
    readonly adVolume?: number;
  }
}

export namespace auction {
  export interface AdRequestThrottlingConfig {
    /** enable or disable this feature */
    readonly enabled: boolean;
    /**
     * the time in seconds that has to pass before a slot can be requested again
     */
    throttle: number;
    /**
     * optional list of ad dom ids that should be included in the ad request throttling
     * if not set, all ad slot requests will be throttled
     */
    includedDomIds?: string[];
  }

  /**
   * How many requestAds calls are needed before the configured ad slot can be requested
   */
  export interface PositionFrequencyConfigDelay {
    readonly minRequestAds: number;
  }

  /**
   * how many impressions are allowed in the defined interval for the configured ad slot.
   */
  export interface PositionFrequencyConfigPacingInterval {
    readonly maxImpressions: number;
    readonly intervalInMs: number;
  }

  /**
   *  how many requestAds call need to be between two winning impressions before the configured
   *  ad slot can be requested again.
   */
  export interface PositionFrequencyConfigPacingRequestAds {
    readonly requestAds: number;
  }

  /**
   * Limit the number of ad requests for a specific ad slot that can be made per requestAds cycle.
   * This is useful for high impact ad slots that should not be requested too often, e.g. interstitials, wallpapers
   * or video ads.
   *
   * Note that this frequency cap does not care if an impression was delivered or not.
   */
  export interface PositionFrequencyConfigAdRequestLimit {
    /**
     * Setting this to `1`means that only one ad request is allowed per requestAds cycle, which
     * translates to one ad request per page view.
     */
    readonly maxAdRequests: number;
  }

  /**
   * A set of possible conditions that all need to be met before the ad slot can request ads.
   */
  export interface PositionFrequencyConfigConditions {
    readonly delay?: PositionFrequencyConfigDelay;
    readonly pacingInterval?: PositionFrequencyConfigPacingInterval;
    readonly pacingRequestAds?: PositionFrequencyConfigPacingRequestAds;
    readonly adRequestLimit?: PositionFrequencyConfigAdRequestLimit;
  }

  export interface PositionFrequencyConfig {
    /**
     * references the ad slot that should be frequency capped.
     *
     * The `domId` or `adUnitCode` doesn't work for all possible use cases, as the interstitial
     * and other out-of-page formats have an auto-generated domId at runtime by gpt.js
     */
    readonly adUnitPath: string;

    /**
     * all list of conditions that need to be met before the ad slot can request ads.
     */
    readonly conditions: PositionFrequencyConfigConditions;
  }

  export interface BidderDisablingConfig {
    /** enable or disable this feature */
    readonly enabled: boolean;

    /** minimum bid rate for a bidder to be disabled */
    readonly minRate: number;
    /** define a minimum number of bid requests sent by a bidder before it can be deactivated */
    readonly minBidRequests: number;

    /** milliseconds until a bidder becomes active again  */
    readonly reactivationPeriod: number;

    /**
     * Optional list of dom ids for positions that should never be disabled.
     */
    readonly excludedPositions?: string[];
  }

  /**
   * @deprecated in favor of BidderFrequencyCappingConfig
   */
  export interface BidderFrequencyConfig {
    /** bidder that should receive the frequency capping  */
    readonly bidder: string;
    /** domId of the slot that should receive the capping  */
    readonly domId: string;
    /** milliseconds until a bidder can become active again  */
    readonly blockedForMs: number;

    /**
     * Optional list of events that should trigger the frequency capping.
     * The main use case is to reduce requests for high impact formats like wallpaper or interstitials.
     *
     * The default is `['bidWon']` which means that the frequency capping is only triggered when a bid is won.
     * For an interstitial format (e.g. from visx) that should be optimized against the google web interstitial,
     * the `bidRequested` event should be added, so the user doesn't see two interstitial directly after each other.
     * This can happen if the first page view is a google web interstitial, because the visx interstitial was requested,
     * but no bid came back and the second page view display the google interstitial, while a visx interstitial is
     * requested directly after the google interstitial is closed.
     *
     * @default ['bidWon']
     */
    readonly events?: Array<'bidWon' | 'bidRequested'>;
  }

  /**
   * How many requestAds calls are needed before the configured ad slot can be requested
   */
  export interface BidderDelayConfig {
    readonly minRequestAds: number;
  }

  export interface BidderFrequencyConfigPacingInterval {
    /**
     * maximum number of impressions that are allowed in the defined interval for the configured bidder
     */
    readonly maxImpressions: number;

    /**
     * The interval in milliseconds in which the maximum impressions are allowed.
     * This is used to pace the bid requests for a specific bidder.
     */
    readonly intervalInMs: number;

    /**
     * Optional list of events that should trigger the frequency capping.
     * The main use case is to reduce requests for high impact formats like wallpaper or interstitials.
     *
     * The default is `['bidWon']` which means that the frequency capping is only triggered when a bid is won.
     * For an interstitial format (e.g. from visx) that should be optimized against the google web interstitial,
     * the `bidRequested` event should be added, so the user doesn't see two interstitial directly after each other.
     * This can happen if the first page view is a google web interstitial, because the visx interstitial was requested,
     * but no bid came back and the second page view display the google interstitial, while a visx interstitial is
     * requested directly after the google interstitial is closed.
     *
     * @default ['bidWon']
     */
    readonly events?: Array<'bidWon' | 'bidRequested'>;
  }

  export interface BidderFrequencyConfigConditions {
    /**
     * How many requestAds calls are needed before the configured ad slot can be requested
     */
    readonly delay?: BidderDelayConfig;

    /**
     * how many impressions are allowed in the defined interval for the configured ad slot.
     */
    readonly pacingInterval?: BidderFrequencyConfigPacingInterval;
  }

  export interface BidderFrequencyCappingConfig {
    /**
     * bidders that should be frequency capped.
     *
     * If not set or empty, all bidders that are configured for this ad slot will be frequency capped.
     */
    readonly bidders?: string[];

    /** domId of the slot that should receive the capping  */
    readonly domId: string;

    /**
     * The conditions that need to be met before the bidder can request ads again.
     */
    readonly conditions: BidderFrequencyConfigConditions;
  }

  export interface FrequencyCappingConfig {
    /** enable or disable this feature */
    readonly enabled: boolean;
    /**
     * capping configuration for bidders and positions.
     * @deprecated in favor of `bidders` and `positions`
     */
    readonly configs?: BidderFrequencyConfig[];

    /** capping configuration for bidders and positions */
    readonly bidders?: BidderFrequencyCappingConfig[];

    /**
     * capping configuration for positions only.
     *
     * This mirrors general ad manager frequency capping and is useful for positions that have a
     * high impact on the user experience and thus should be reduced in frequency.
     */
    readonly positions?: PositionFrequencyConfig[];

    /**
     * If frequency capping state should be persisted into session storage.
     *
     * This is necessary for SSR pages, but should be disabled for SPA pages as no real page reload
     * is happening there.
     *
     * @default false
     */
    readonly persistent?: boolean;
  }

  export interface PreviousBidCpmsConfig {
    /** enable or disable this feature */
    readonly enabled: boolean;
  }

  /**
   * ## Interstitial channels
   *
   * A channel is the type of integration, which the ad will be rendered through.
   *
   * - `gam`: The interstitial ad is rendered through the Google Ad Manager Web Interstitials.
   * - `c`: The interstitial ad is rendered through custom a custom ad tag configuration, which
   *        could be a header bidding interstitial or a custom implementation.
   *
   */
  export type InterstitialChannel = 'gam' | 'c';

  /**
   * ## Interstitial Config
   *
   * The global auction context can add additional behaviour to the interstitial ad format through
   * this extension.
   *
   * Note that this does not replace, but extend the frequency capping feature. While the frequency
   * capping is used to limit the overall number of interstitials displayed to a user, this
   * configuration is used to control the order and types of channels and interstitial may be requested.
   */
  export interface InterstitialConfig {
    readonly enabled: boolean;

    /**
     * The ad unit path for the interstitial ad slot.
     * This is used to identify the interstitial ad slot in the ad server.
     */
    readonly adUnitPath: string;

    /**
     * The DOM ID of the interstitial ad slot.
     *
     * The Google Web Interstitials use a dynamic DOM ID that is generated at runtime, but all
     * other integrations require a DOM ID to properly perform an auction.
     */
    readonly domId: string;

    /**
     * The channels that are allowed to be used for the interstitial ad format and in which order
     * they should be requested.
     *
     * Duplicate channels are not allowed. After the first appearance of a channel, all subsequent
     * appearances are ignored.
     *
     * If the priority is empty, the interstitial ad format will not be requested at all.
     */
    readonly priority: InterstitialChannel[];

    /**
     * Time-to-live in milliseconds for the interstitial state stored in local storage.
     *
     * This value can influence the priority of the interstitial ad format as a channel might get
     * more share of ad requests if the interstitial state is not cleared frequently or cleared too
     * frequently.
     *
     * @default is 30 minutes
     */
    readonly ttlStorage?: number;
  }

  /**
   * ## Anchor channels
   *
   * A channel is the type of integration, which a top or bottom anchor ad will be rendered
   * through. Structurally identical to {@link InterstitialChannel}.
   *
   * - `gam`: The anchor ad is rendered through GAM's `defineOutOfPageSlot` with
   *   `TOP_ANCHOR`/`BOTTOM_ANCHOR`. Collapsibility is a GAM-UI/line-item setting applied to
   *   this channel's creative - not a distinct channel or format value.
   * - `c`: The anchor ad is rendered through our custom sticky header/footer container with
   *   prebid demand.
   */
  export type AnchorChannel = 'gam' | 'c';

  /**
   * ## Anchor Config
   *
   * Configures one independent anchor waterfall instance - top, bottom-mobile, and
   * bottom-desktop each get their own `AnchorConfig` and their own session-persisted priority
   * state. Shaped like {@link InterstitialConfig}, but the rotation policy only shifts
   * priority on an empty ad response (`gam`) or no bid (`c`) - the winning channel is kept
   * as long as it keeps delivering. This differs from the interstitial waterfall, which
   * rotates on every attempt to work around a GAM-hardwired frequency cap that anchor formats
   * don't have.
   */
  export interface AnchorConfig {
    readonly enabled: boolean;

    /**
     * The ad unit path for the anchor ad slot. May contain ad unit path variables.
     */
    readonly adUnitPath: string;

    /**
     * The DOM ID of the anchor ad slot.
     */
    readonly domId: string;

    /**
     * The channels that are allowed to be used for this anchor ad and in which order they
     * should be requested.
     *
     * Duplicate channels are not allowed. After the first appearance of a channel, all
     * subsequent appearances are ignored.
     *
     * If the priority is empty, this anchor ad will not be requested at all.
     */
    readonly priority: AnchorChannel[];

    /**
     * Time-to-live in milliseconds for the anchor state stored in session storage.
     *
     * @default is 30 minutes
     */
    readonly ttlStorage?: number;
  }

  /**
   * Track the latest winning bidder per ad unit based on the prebid `bidWon` event.
   */
  export interface TrackWinningBidderConfig {
    readonly enabled: boolean;
  }

  /**
   * ## Rewarded Ad channels
   *
   * A channel is one of the concrete partner integrations capable of serving a rewarded ad.
   *
   * - `gam`: Google Ad Manager Rewarded Ads for Web
   * - `welect`: Welect Ad Chooser
   */
  export type RewardedAdChannel = 'gam' | 'welect';

  /**
   * Describes what the user is granted when a rewarded ad has been completed.
   *
   * The `gam` channel supplies this dynamically via the `rewardedSlotGranted` event. The
   * `welect` channel has no such event, so its payload is a static value fixed in the
   * channel configuration. Either way, the publisher always receives the same payload shape.
   */
  export interface RewardPayload {
    /** the number of items included in the reward */
    readonly amount: number;

    /** the type of item included in the reward (e.g. "coin") */
    readonly type: string;
  }

  /**
   * Configuration for the `gam` rewarded ad channel (Google Ad Manager Rewarded Ads for Web).
   */
  export interface RewardedAdGamConfig {
    /**
     * The ad unit path for the rewarded ad slot. May contain ad unit path variables.
     */
    readonly adUnitPath: string;
  }

  /**
   * Configuration for the `welect` rewarded ad channel (Welect Ad Chooser).
   */
  export interface RewardedAdWelectConfig {
    /**
     * The partner specific Welect SDK bundle URL, e.g.
     * `https://static.welect.de/p/bundles/<a-bundle-id>.js`
     */
    readonly bundleUrl: string;

    /**
     * The static reward payload returned on a successful Welect session. Welect does not
     * provide a dynamic payload, so this value is used for every `granted` result.
     */
    readonly payload: RewardPayload;

    /**
     * If enabled, a valid existing Welect token short-circuits to `granted` with the
     * configured payload without showing an ad. This avoids re-annoying users that already
     * earned the reward in this session.
     *
     * @default true
     */
    readonly checkToken?: boolean;
  }

  /**
   * ## Rewarded Ad Config
   *
   * Configures the `moli.rewardedAd()` runtime API. Within a single `rewardedAd()` call, moli
   * attempts each configured channel in `priority` order, falling through to the next channel
   * immediately if the current one has no fill (rewarded ad waterfall). The call resolves once
   * a channel grants the reward, the user cancels, or every channel is exhausted.
   *
   * If the feature is disabled, `priority` is empty or a prioritized channel is missing its
   * configuration block, `rewardedAd()` resolves with `{ state: 'empty' }`.
   *
   * @example
   * ```js
   * globalAuctionContext: {
   *   rewardedAd: {
   *     enabled: true,
   *     priority: ['gam', 'welect'],
   *     timeoutMs: 5000,
   *     gam: { adUnitPath: '/1234/publisher/rewarded' },
   *     welect: {
   *       bundleUrl: 'https://static.welect.de/p/bundles/example.js',
   *       payload: { amount: 1, type: 'article' }
   *     }
   *   }
   * }
   * ```
   */
  export interface RewardedAdConfig {
    readonly enabled: boolean;

    /**
     * The channels that are allowed to serve a rewarded ad and the order in which they are
     * attempted within a single `rewardedAd()` call.
     *
     * If the priority is empty, `rewardedAd()` resolves with `{ state: 'empty' }`.
     */
    readonly priority: RewardedAdChannel[];

    /**
     * Per-channel attempt budget in milliseconds - not a total budget for the whole waterfall.
     *
     * For the `gam` channel this is the time to wait for the `rewardedSlotReady` event before
     * the slot is destroyed and the attempt is treated as no-fill.
     */
    readonly timeoutMs: number;

    /**
     * Configuration for the `gam` channel. Required if `priority` contains `gam`.
     */
    readonly gam?: RewardedAdGamConfig;

    /**
     * Configuration for the `welect` channel. Required if `priority` contains `welect`.
     */
    readonly welect?: RewardedAdWelectConfig;
  }

  export interface GlobalAuctionContextConfig {
    /**
     * Disable bidders that lack auction participation
     */
    readonly biddersDisabling?: Overridable<BidderDisablingConfig>;

    /**
     * Throttle ad requests for a slot to avoid flooding the ad server.
     * This is a general safeguard and should always be active. Mostly single page apps benefit from this, if a dev
     * misuses `React.useEffect` or similar implementations that constantly re-render and thus trigger ad requests.
     */
    readonly adRequestThrottling?: Overridable<AdRequestThrottlingConfig>;

    /**
     * Set frequency capping for a specific slot and bidder
     */
    readonly frequencyCap?: Overridable<FrequencyCappingConfig>;

    /**
     * Save previous prebid bid cpms on this position
     */
    readonly previousBidCpms?: Overridable<PreviousBidCpmsConfig>;

    /**
     * Additional configuration options for the interstitial ad format.
     *
     * - Set priorities which channel ( gam web interstitial or custom interstitial )
     * - Configure waterfall scenarios for the interstitial ad format "gam > custom" or "custom > gam"
     */
    readonly interstitial?: Overridable<InterstitialConfig>;

    /**
     * Anchor waterfall for the bottom anchor position on mobile (`mobile_stickyad`).
     * Independent priority state from `anchorBottomDesktop` and `anchorTop`.
     */
    readonly anchorBottomMobile?: Overridable<AnchorConfig>;

    /**
     * Anchor waterfall for the bottom anchor position on desktop (`floorad`).
     * Independent priority state from `anchorBottomMobile` and `anchorTop`.
     */
    readonly anchorBottomDesktop?: Overridable<AnchorConfig>;

    /**
     * Anchor waterfall for the top anchor position (header).
     * Independent priority state from `anchorBottomMobile` and `anchorBottomDesktop`.
     */
    readonly anchorTop?: Overridable<AnchorConfig>;

    /**
     * Enable tracking the latest winning bidder per ad unit from the prebid `bidWon` event.
     */
    readonly trackWinningBidder?: Overridable<TrackWinningBidderConfig>;

    /**
     * Configuration for the `moli.rewardedAd()` runtime API.
     *
     * - Set which channels (gam rewarded ads for web or welect) may serve a rewarded ad
     * - Configure waterfall scenarios for the rewarded ad format "gam > welect" or "welect > gam"
     */
    readonly rewardedAd?: Overridable<RewardedAdConfig>;
  }
}

/** slot behaviour namespace */
export namespace behaviour {
  /**
   * ## Slot Loading
   *
   * The ad slot loading behaviour is configurable to support various use cases.
   *
   * ## Eager
   *
   * This is the most common use case. A slot is immediately requested and displayed.
   * There is no additional configuration necessary.
   *
   * @see [[EagerAdSlot]]
   *
   * ## Lazy
   *
   * This delays the ad request until a certain `trigger` is called. Use cases for this setting:
   *
   * 1. Show an ad slot when a certain element is visible
   * 2. Show an ad slot when a user performs a certain action (e.g. clicks a button)
   * 3. Show an ad slot only under certain conditions (e.g. x number of elements available)
   *
   * [DFP also offers a lazy loading feature](https://developers.google.com/doubleclick-gpt/reference#googletag.PubAdsService_enableLazyLoad), which
   * only covers the first use case.
   */
  export interface ISlotLoading {
    readonly loaded: 'eager' | 'manual' | 'infinite' | 'backfill';

    /**
     * Defines a bucket in which this slot should be loaded. This allows to publishers to configured a set of ad
     * slots that should run in a separate auction. This can have positive revenue impacts on some prebid partners
     * that bid poorly if too many placements are requested at once.
     *
     * Even though this property is available on all loading behaviours only `eager` have an effect as these are loaded immediately.
     *
     * All lazy slots are loaded in a separate auction anyway.
     *
     * For slots with a `manual` loading behaviour it's the publishers responsibility to load those in the proper
     * buckets. The easiest way is to use the `moli.refreshBucket` API.
     *
     * ## Device specific buckets
     *
     * Instead of a single bucket name, it's possible to configure different buckets for desktop and mobile.
     * This is especially useful for certain ad slots that always need to be requested together for roadblocking, such
     * as wallpaper/skin ads, interstitials, or other high-impact formats.
     *
     * @see [[bucket.GlobalBucketConfig]]
     */
    readonly bucket?: bucket.AdSlotBucket;
  }

  /**
   * An ad slot which is requested during page load.
   * This is the standard behaviour.
   */
  export interface Eager extends ISlotLoading {
    readonly loaded: 'eager';
  }

  /**
   * An ad slot which must be triggered via the `moli.refreshAdSlot` API.
   */
  export interface Manual extends ISlotLoading {
    readonly loaded: 'manual';
  }

  /**
   * The one infinite ad slot whose configuration will be copied if the `moli.refreshInfiniteAdSlot` API is triggered.
   *
   * This is mainly the case in combination with the lazy-loading module which needs a CSS selector
   * to identify the ad slots that should be lazily loaded PLUS get an automatic sequential numbering.
   *
   * Therefore, the `selector` configured here needs to be used in the lazy-loading module configuration. The module
   * looks for fitting HTML elements in the whole document of the browser window and refreshes them lazily using the
   * configuration of the 'infinite' slot.
   *
   * Also, it manages the moli debugger's display of how many infinite slots with the given selector are rendered at the moment.
   *
   * Valid examples (every CSS selector can be used):
   *
   * ```js
   * {
   *   loaded: 'infinite',
   *   selector: '.ad-infinite'
   * }
   * ```
   * or
   *
   * ```js
   * {
   *   loaded: 'infinite',
   *   selector: '[data-js="ad-infinite"]'
   * }
   * ````
   *
   */
  export interface Infinite extends ISlotLoading {
    readonly loaded: 'infinite';

    /**
     * @deprecated The selector is configured in the lazy loading module configuration.
     */
    readonly selector?: string;
  }

  /**
   * This loading behaviour describes slots that are loaded through a backfill integration.
   * A backfill slot is never loaded by default and needs to be refreshed manually along with the backfill option set.
   * This is neccessary to differentiate between slots that are loaded manually and slots that are loaded through a backfill integration.
   */
  export interface Backfill extends ISlotLoading {
    readonly loaded: 'backfill';
  }

  /**
   * all available slot loading behaviours.
   */
  export type SlotLoading = Eager | Manual | Infinite | Backfill;

  /** all available triggers for loading behaviours */
  export type Trigger = EventTrigger;

  /**
   * Triggers when a certain event is fired via `dispatchEvent` on window, document, or any other
   * element.
   */
  export interface EventTrigger {
    readonly name: 'event';

    /** the event name */
    readonly event: string;

    /**
     * the source that fires the event.
     * - window
     * - document
     * - or a query selector for a DOM Node
     */
    readonly source: Window | Document | string;
  }
}

/** gpt types */
export namespace gpt {
  /**
   * Configure the ad slot position
   *
   * - `in-page` is the standard display ad
   * - 'interstitial' combines the out-of-page-interstitial with prebid demand. It's a custom extension.
   * - `out-of-page` uses the `defineOutOfPageSlot` API
   * - `out-of-page-interstitial` - `googletag.enums.OutOfPageFormat.INTERSTITIAL`
   * - `out-of-page-top-anchor` - `googletag.enums.OutOfPageFormat.TOP_ANCHOR`
   * - `out-of-page-bottom-anchor` - `googletag.enums.OutOfPageFormat.BOTTOM_ANCHOR`
   * - `anchor-bottom` / `anchor-top` combine the out-of-page top/bottom anchor with prebid
   *   demand, analogous to `interstitial` vs `out-of-page-interstitial`. Which channel is used
   *   is decided by the anchor waterfall (see `auction.AnchorConfig`).
   *
   * @see [Display anchor ad](https://developers.google.com/publisher-tag/samples/display-anchor-ad)
   * @see [OutOfPageFormat](https://developers.google.com/publisher-tag/reference#googletag.enums.OutOfPageFormat)
   *
   */
  export type Position =
    | 'in-page'
    | 'interstitial'
    | 'out-of-page'
    | 'out-of-page-interstitial'
    | 'out-of-page-top-anchor'
    | 'out-of-page-bottom-anchor'
    | 'anchor-bottom'
    | 'anchor-top';

  /**
   * ## Gpt ad slot configuration
   * @deprecated in favor of googletag.GptSlotSettingsConfig.
   */
  export interface GptAdSlotConfig {
    /**
     * Sets whether the slot div should be hidden when there is no ad in the slot.
     * Defaults to true.
     *
     * Correlates directly to googletag.IAdSlot.setCollapseEmptyDiv().
     * @deprecated please use googletag.GptSlotSettingsConfig.collapseDiv instead.
     */
    collapseEmptyDiv?: boolean;
  }
}

/** header bidding types */
export namespace headerbidding {
  /**
   * A `PrebidAdSlotConfig` can either be created
   *
   * - as a static value
   * - from a function which takes a `PrebidAdSlotContext`
   *
   * An ad slot config can either be a single value or an array of values.
   * Prebid merges those multiple definitions back into one. This allows size
   * configuration hacks, e.g. for the xaxis prebid integration.
   */
  export type PrebidAdSlotConfigProvider = PrebidAdSlotConfig | PrebidAdSlotConfig[];

  export type BidderSupplyChainNode = {
    readonly bidder: prebidjs.BidderCode;

    /**
     * The bidder specific supply chain node
     */
    readonly node: SupplyChainObject.ISupplyChainNode;

    /**
     * if true the `node` will be added to the supply chain configuration.
     */
    readonly appendNode: boolean;
  };

  /**
   * Configuration object for `pbjs.setBidderConfig` calls.
   *
   * ## Prebid setBidderConfig docs
   *
   * This function is similar to setConfig, but is designed to support certain bidder-specific
   * scenarios.
   *
   * Configuration provided through the setConfig function is globally available to all bidder
   * adapters. This makes sense because most of these settings are global in nature. However,
   * there are use cases where different bidders require different data, or where certain parameters
   * apply only to a given bidder. Use setBidderConfig when you need to support these cases.
   *
   * @see https://docs.prebid.org/dev-docs/publisher-api-reference/setBidderConfig.html
   */
  export interface SetBidderConfig {
    /**
     * The configuration object that will be passed to `pbjs.setBidderConfig`.
     */
    readonly options: prebidjs.IBidderConfig;

    /**
     * Note if you would like to add to existing config you can pass true for the optional second
     * mergeFlag argument like setBidderConfig(options, true).
     *
     * If not passed, this argument defaults to false and setBidderConfig replaces all values for specified bidders.
     */
    readonly merge?: boolean;
  }

  export interface PrebidConfig {
    /** https://prebid.org/dev-docs/publisher-api-reference.html#module_pbjs.setConfig  */
    readonly config: prebidjs.IPrebidJsConfig;

    /** External prebid distribution url */
    readonly distributionUrl?: string;

    /** optional bidder settings */
    readonly bidderSettings?: prebidjs.IBidderSettings;

    /**
     * An optional list of configs that will be applied through `pbjs.setBidderConfig`.
     *
     * This is useful for configuring bidder specific settings that are not part of the
     * `pbjs.setConfig` API or custom extensions that are not part of the prebid.js core, such as
     *
     * - schain configuration
     * - bidder specific openrtb extensions
     *
     * **Prebid setBidderConfig docs**
     *
     * This function is similar to setConfig, but is designed to support certain bidder-specific
     * scenarios.
     *
     * Configuration provided through the setConfig function is globally available to all bidder
     * adapters. This makes sense because most of these settings are global in nature. However,
     * there are use cases where different bidders require different data, or where certain parameters
     * apply only to a given bidder. Use setBidderConfig when you need to support these cases.
     *
     * @see https://docs.prebid.org/dev-docs/publisher-api-reference/setBidderConfig.html
     */
    readonly bidderConfigs?: SetBidderConfig[];

    /**
     * optional list of analytic adapters that will be enabled through the `enableAnalytics` API.
     *
     * Note: the configuration should contain no duplicate adapters as the ad tag will make no
     *       attempt to deduplicate.
     *
     * Note: `iiqAnalytics` cannot be configured here. The `intentiq` module enables it itself with
     *       the same config object it gives the `intentIqId` userId submodule - see
     *       `modules.intentiq.IntentIqModuleConfig`.
     *
     * @see https://docs.prebid.org/dev-docs/publisher-api-reference/enableAnalytics.html
     * @see https://docs.prebid.org/overview/analytics.html
     */
    readonly analyticAdapters?: prebidjs.analytics.ConfigurableAnalyticsAdapter[];

    /** prebid bidder supply chain configuration */
    readonly schain: {
      /** supply chain node for each bidder */
      readonly nodes: BidderSupplyChainNode[];
    };

    /**
     * if set to true the ad units will not be added via `pbjs.addAdUnits`, but created as ephemeral ad units each time
     * an auction is triggered.
     *
     * @default is false
     */
    readonly ephemeralAdUnits?: boolean;

    /**
     * A timeout in milliseconds for the prebid auction. If for whatever reason never calls the bidsBackHandler, this
     * timeout will be used to continue anyway to minimize the revenue impact.
     *
     * Note that the max of the auction timeout or failsafeTimeout will be used to avoid misconfiguration.
     *
     * The default is chosen to be 2000ms longer than the auction timeout to give the auction a chance to finish.
     * Usually auction timeouts range from 500ms to 3000ms, which makes 2000ms extra for a failsafe a fair guess.
     *
     * @default auction timeout + 2000ms
     */
    readonly failsafeTimeout?: number;

    /**
     * Optional property to configure a video renderer for outstream video ads.
     * This is required for prebid server outstream to work.
     */
    readonly backupVideoRenderer?: {
      /**
       * The URL to the video renderer script.
       */
      readonly url: string;
    };

    /**
     * If set to true, the prebid auction will be clear on every `requestAds` call.
     * This can be useful in single page applications where the ad slots are reused.
     *
     * By default, this is false and the prebid auction will not be cleared.
     * Make sure if you enable this, to monitor the impact.
     *
     * @default false
     */
    readonly clearAllAuctions?: boolean;

    /** optional listener for prebid events */
    // FIXME must be moved somewhere else. This is a runtime config thing for modules
    //  listener?: PrebidListenerProvider;
  }

  /**
   * Configuration for a prebid enabled ad slot
   */
  export interface PrebidAdSlotConfig {
    /**
     * bids configuration
     *
     * https://prebid.org/dev-docs/publisher-api-reference.html#addAdUnits-AdUnitProperties
     */
    readonly adUnit: prebidjs.IAdUnit;
  }

  /**
   * Allow Amazon to target on hashed user email addresses when consent is given.
   */
  export interface A9PublisherAudienceConfig {
    /**
     * enabled or disable
     */
    readonly enabled: boolean;

    /**
     * user email address hashed with SHA256
     */
    readonly sha256Email: string;
  }

  /**
   * The maximum depth of the adUnitPath for a9 bid requests.
   */
  export type A9SlotNamePathDepth = 3 | 4 | 5;

  export interface A9Config {
    /**
     * Disable Amazon TAM / A9 integration
     * @default true
     */
    readonly enabled?: boolean;

    /**
     * Add conditions to disable a9 for certain pages.
     * Note that this is a global setting and will disable a9 for all ad slots.
     *
     * NOTE: single page applications are not supported yet. The aps script is loaded initially.
     *       If the first page view does not load the aps script, it will never be loaded for the
     *       entire session.
     */
    readonly labelAll?: string[];

    /**
     * publisher ID
     */
    readonly pubID: string;

    /**
     * Defaults to //c.amazon-adsystem.com/aax2/apstag.js
     */
    readonly scriptUrl?: string;

    /**
     * bids timeout for a9
     */
    readonly timeout: number;

    /**
     * timeout for the cmp provider to return a consent string
     */
    readonly cmpTimeout: number;

    /**
     * If set to true the yield optimization floor price will be sent to amazon.
     *
     * default: false
     */
    readonly enableFloorPrices?: boolean;

    /**
     * Configure the floor price currency. Will be mandatory once the feature is out of beta.
     */
    readonly floorPriceCurrency?: apstag.Currency;

    /**
     * all sizes that requests will be made for and are supported by a9.
     *
     * default: requesting all sizes that are defined in the adSlot configuration.
     */
    readonly supportedSizes?: googleAdManager.SlotSize[];

    /**
     * Configure the Amazon _Publisher Audiences_ feature.
     */
    readonly publisherAudience?: A9PublisherAudienceConfig;

    /**
     * Configure the maximum depth for all slotName paths in a9 requests.
     */
    readonly slotNamePathDepth?: A9SlotNamePathDepth;

    /**
     * Supply Chain Object for Amazon TAM
     *
     * Recently Amazon TAM asked partners to remove the Amazon TAM specific node as it is not required anymore.
     */
    readonly schainNode?: SupplyChainObject.ISupplyChainNode;
  }

  /**
   * Most of the a9 configuration is derived from the [[IAdSlot]] definition that provides
   * the configuration.
   *
   * - `slotID` - is defined by the slot `domId`
   * - `slotName` - is defined by the slot `adUnitPath`
   * - `sizes` - is defined by the slot `sizes`
   *
   *
   * @see [[apstag.ISlot]] internal A9 apstag documentation.
   */
  export interface A9AdSlotConfig {
    /** Filter ad slot based on the given labels */
    readonly labelAll?: string[];
    /** Filter ad slot based on the given labels */
    readonly labelAny?: string[];
    /** Optional media type (default to display) */
    readonly mediaType?: 'display' | 'video';
    /** Optional configuration of the maximum depth for the slotName path of this adSlot. (overrides the value in the global a9 config) */
    readonly slotNamePathDepth?: A9SlotNamePathDepth;
  }
}

/**
 * Global schain configuration for the ad tag
 */
export namespace schain {
  /**
   * Config object for the supply chain
   */
  export interface SupplyChainConfig {
    /**
     * All supply chain object node arrays will start with this node.
     * This should be the saleshouse or publisher that triggers the bid requests.
     */
    readonly supplyChainStartNode: SupplyChainObject.ISupplyChainNode;
  }
}

export namespace bucket {
  /**
   * The bucket name for an ad slot. Can be a string (just the name of the bucket) or an object that
   * can contain buckets for each device type.
   */
  export type AdSlotBucket = string | Partial<Record<Device, string>>;

  /**
   * ## Bucket config
   *
   * General settings for ad slot loading in buckets.
   *
   * ## Bucket use cases
   *
   * There are several use cases
   *
   * ### Bidder performance
   *
   * There are bidders (e.g. IndexExchange, Yieldlab) that have a better performance if a single request contains
   * only a small amount of placement ids. Buckets allow the publisher to group ad slots together and run in a
   * separate auction.
   *
   * ### Above and below the fold
   *
   * It's possible to bucket ad slots with higher priority.
   * NOTE: there's no feature for delay or prioritization yet!
   *
   */
  export interface GlobalBucketConfig {
    /**
     * if set to true, ad slots will be loaded in buckets as specified in the
     * ad slot configuration.
     *
     * Default: false
     */
    readonly enabled: boolean;

    /**
     * to customize the timeout per bucket, which overrides the Prebid's/A9 timeout.
     */
    readonly bucket?: BucketConfigMap;
  }

  export interface BucketConfig {
    /**
     * timeout used for prebid / a9 requests in this bucket
     */
    readonly timeout: number;
  }

  export type BucketConfigMap = {
    readonly [bucketName: string]: BucketConfig;
  };
}

/**
 * Configuration namespace for the bridge (backfill) configuration
 */
export namespace bridge {
  export interface BridgeConfig {
    /**
     * If enabled, the implementation will be activated to handle postMessage events from creatives
     * or other systems to refresh ad slots.
     */
    readonly enabled: boolean;
  }
}

/**
 * ## Label-conditioned config overrides
 *
 * Wraps a configuration `C` so a publisher can provide a default configuration plus an ordered list
 * of label-conditioned `overrides`. At the first ad request the active labels select the **first
 * matching** override, whose `config` **fully replaces** the default (no field-by-field merge). If no
 * override matches, the default is used.
 *
 * This wrapper is shared by two concepts: module configs (`modules.ModulesConfig`) and the
 * first-level features of the Global Auction Context (`auction.GlobalAuctionContextConfig`).
 *
 * The override selector (`labelAll` / `labelAny` / `labelNone`) picks *which* config. For modules it
 * is orthogonal to the module activation gate (`labelCondition`); auction features have no separate
 * activation gate, so an override `config` with `enabled: false` is the only way to disable a feature
 * for its labels.
 *
 * Override selection runs once, at configure / initialize time. SPA navigations do not re-resolve it;
 * the configuration is fixed for the page lifetime. Implementations never see `overrides` — they
 * receive an already-resolved configuration.
 *
 * The override `config` is the bare config `C`, which has no `overrides` field, so nesting overrides
 * is structurally impossible.
 *
 * @example
 * ```js
 * // adReload runs with a 30s interval by default, but only 60s on the "article" label
 * adReload: {
 *   enabled: true,
 *   refreshInterval: 30000,
 *   overrides: [
 *     {
 *       labelAll: ['article'],
 *       config: { enabled: true, refreshInterval: 60000 }
 *     },
 *     {
 *       labelAny: ['no-reload'],
 *       config: { enabled: false }
 *     }
 *   ]
 * }
 * ```
 */
export type Overridable<C> = C & {
  /**
   * Ordered list of label-conditioned configuration overrides. The first entry whose label
   * condition matches the active labels fully replaces the default configuration. If none match,
   * the default configuration is used.
   */
  readonly overrides?: ReadonlyArray<LabelCondition & { readonly config: C }>;
};

export namespace modules {
  export interface IModuleConfig {
    /**
     * If set to true the module will be enabled.
     */
    readonly enabled: boolean;

    /**
     * Optional configuration to activate the module only if the specific label conditions are met.
     */
    readonly labelCondition?: LabelCondition;
  }

  export namespace adreload {
    export type RefreshIntervalOverrideEntry = {
      /**
       * Default refresh interval override for this ad slot.
       */
      default?: number;
      /**
       * Optional bidder specific refresh interval overrides for this ad slot.
       */
      bidders?: Partial<Record<prebidjs.BidderCode, number>>;
    };

    export type RefreshIntervalOverrides = {
      [slotDomId: string]: number | RefreshIntervalOverrideEntry;
    };

    /**
     * A predicate on a single Viewability Override entry. Compared against the slot's live
     * Format Targeting Value (`slot.getTargeting(formatKey)`) at `trackSlot()` time - no
     * cross-module lookup required, works uniformly for anchor and interstitial slots.
     *
     * Multiple fields on one condition are ANDed together; OR is expressed by adding another
     * entry to the {@link ViewabilityOverrides} list, not by this condition itself.
     */
    export type ViewabilityOverrideCondition = {
      readonly format?: googleAdManager.FormatTargetingValue;
    };

    export type ViewabilityOverrideEntryBase = {
      /**
       * An optional bucket that is used to refresh the ad slot and all other ad slots in the same bucket.
       * This is mainly used for the skin ad format, that requires the entire 'page' bucket to be refreshed,
       * if the wallpaper_pixel ad slot is reloaded.
       *
       * NOTE: use with caution! This will refresh all ads in the same bucket, which could refresh slots that
       *       are not in viewport.
       */
      refreshBucket?: boolean;

      /**
       * Restricts this entry to slots whose live Format Targeting Value matches. Omitted means
       * "always matches" - see {@link ViewabilityOverrides} for how the entry list is resolved.
       */
      conditions?: ViewabilityOverrideCondition;
    };

    export type ViewabilityOverrideEntryCss = ViewabilityOverrideEntryBase & {
      variant: 'css';
      /** Used to select a single element to monitor for viewability */
      cssSelector: string;
    };

    export type ViewabilityOverrideEntryDisabled = ViewabilityOverrideEntryBase & {
      /**
       * Enable reloading ads that are not in viewport. It is not advised to use this option.
       * Impressions are usually only counted on ads that have been 50% visible, and it's generally not
       * very user-centric to load stuff that is out of viewport.
       */
      variant: 'disabled';

      /**
       * Enable reloading ads that are not in viewport without any restrictions.
       *
       * It is not advised to use this option. Impressions are usually only counted on ads that
       * have been 50% visible, and it's generally not very user-centric to load stuff that is out
       * of viewport.
       *
       * Set this to false and provide additional configuration options to restrict the unconditional
       * ad reload to certain advertisers.
       */
      disableAllAdVisibilityChecks: boolean;

      /**
       *  An optional list of advertisers that are allowed to be reloaded, but no additional ad visibility check is performed.
       *  This is necessary for special formats that may take a bit of time to render and the DOM elements are not yet ready,
       *  when the IntersectionObserver is about to be configured.
       */
      disabledAdVisibilityCheckAdvertiserIds?: number[];
    };

    /**
     * A set of different configuration options for a viewability override setting.
     * Each entry is per position and can be used to override the default viewability behavior.
     */
    export type ViewabilityOverrideEntry =
      ViewabilityOverrideEntryCss | ViewabilityOverrideEntryDisabled;

    /**
     * Viewability is measured by gpt visibility events or a separate IntersectionObserver.
     *
     * This configuration object allows to provide a CSS selector to check for visibility.
     * If set and available in the DOM it will be used to check for visibility with an IntersectionObserver.
     * Otherwise, the configured default behavior will be used.
     *
     * A record in this overrides object is a mapping of a slot's DOM id to the override
     * configuration - either a single entry, or an ordered list of entries. For a list, the
     * first entry whose `conditions` matches the slot's live Format Targeting Value - or that
     * has no `conditions` at all - wins outright; entries are never merged. If nothing matches,
     * the slot's own div is monitored instead.
     */
    export type ViewabilityOverrides = {
      /**
       * Ad Slot DOM ID to viewability configuration
       */
      [slotDomId: string]: ViewabilityOverrideEntry | ViewabilityOverrideEntry[] | undefined;
    };

    export type UserActivityParameters = {
      /**
       * The duration in milliseconds the page is considered to be "actively used" after the last user action. Changes to page visibility
       * always directly set the state to inactive.
       */
      readonly userActivityDuration: number;

      /**
       * The duration in milliseconds after that we start listening for new user actions to keep the "active" state. This was introduced
       * such that we don't keep up expensive listeners on all user actions all the time.
       *
       * Must be smaller than userActivityDuration.
       */
      readonly userBecomingInactiveDuration: number;
    };

    /**
     * Used to configure the strictness of user activity checks.
     */
    export type UserActivityLevelControl =
      | { level: 'strict' }
      | { level: 'moderate' }
      | { level: 'lax' }
      | ({ level: 'custom' } & UserActivityParameters);

    export interface AdReloadModuleConfig extends IModuleConfig {
      /**
       * Ad slots that should never be reloaded
       */
      excludeAdSlotDomIds: string[];

      /**
       * Ad slots that have an influence on content positioning should be included here. The ad reload
       * module will make sure that reloading these slots will not negatively impact CLS scores.
       *
       * @see https://web.dev/cls/
       */
      optimizeClsScoreDomIds: string[];

      /**
       * Include list for advertisers that are eligible to be reloaded.
       * The id can be obtained from your google ad manager in the admin/company section.
       */
      includeAdvertiserIds: number[];

      /**
       * Include list for yield group ids that are eligible to be reloaded.
       * The id can be obtained from your google ad manager in the yield_group/list section.
       */
      includeYieldGroupIds: number[];

      /**
       * Include list for orders that are eligible to be reloaded.
       */
      includeOrderIds: number[];

      /**
       * Exclude list for orders that are eligible to be reloaded.
       */
      excludeOrderIds: number[];

      /**
       * Time an ad must be visible before it can be reloaded.
       */
      refreshIntervalMs?: number;

      /**
       * Configures an override for the default refresh interval configured in
       * `refreshIntervalMs` per ad slot.
       *
       * Supports either a plain number (`slot -> interval`) or an object with
       * a slot default and optional bidder specific overrides.
       */
      refreshIntervalMsOverrides?: RefreshIntervalOverrides;

      /**
       * Configure what defines a user as active / inactive.
       */
      userActivityLevelControl?: UserActivityLevelControl;

      /**
       * Enable reloading ads that are not in viewport. It is not advised to use this option.
       * Impressions are usually only counted on ads that have been 50% visible and it's generally not
       * very user-centric to load stuff that is out of viewport.
       */
      disableAdVisibilityChecks?: boolean;

      /**
       * Overrides the default viewability measurement with a custom target DOM element.
       *
       * This can be used to measure viewability of an ad slot that is not using the default ad slot
       * div container, but creates a separate container on the page. This is the case for certain
       * special ad formats like seedtag's or GumGum's inScreen, YOCs mystery scroller and similar mobile
       * sticky formats.
       *
       * It can also be used to measure viewability for ad skin formats to apply ad reload accordingly.
       *
       */
      viewabilityOverrides?: ViewabilityOverrides;
    }
  }

  export namespace cleanup {
    /**
     * == Cleanup Module ==
     *
     * Cleans up special formats if enabled (on user navigation and ad reload), especially useful for SPAs.
     *
     * The configs can either provide CSS selectors of the html elements that are part of the special/out-of-page formats and should be deleted
     * or JS as a string that will be evaluated by the module in order to remove these elements.
     *
     * @see cleanup module
     */
    export interface CleanupModuleConfig extends IModuleConfig {
      /**
       * Information about whether the cleanup module is enabled or not.
       */
      readonly enabled: boolean;
      /**
       * A list of configurations.
       */
      readonly configs: CleanupConfig[];
    }

    export interface CSSDeletionMethod {
      /**
       * The CSS selectors of the html elements in the DOM that should be removed.
       */
      readonly cssSelectors: string[];
    }

    export interface JSDeletionMethod {
      /**
       * JavaScript code as a string that will be executed as given
       * (and most likely deletes the html elements of the special format).
       */
      readonly jsAsString: string[];
    }

    /**
     * Destroys the googletag slot matching `CleanupConfig.domId` via `googletag.destroySlots()`.
     * Used for GAM-only out-of-page formats (e.g. anchor ads) where there is no prebid bidder
     * involved, so there is nothing for `CSSDeletionMethod`/`JSDeletionMethod` to clean up in the
     * DOM - the stale GAM slot itself is the thing that must go before it's redefined.
     *
     * Out-of-page slots (anchor/interstitial) never get GPT's own element id set to `domId`, so
     * the lookup also matches by `adUnitPath` as a fallback (see `ads/modules/cleanup/index.ts`).
     */
    export interface GamSlotDeletionMethod {
      readonly destroySlot: true;

      /**
       * The slot's ad unit path, may contain the same placeholders as elsewhere (`{device}`,
       * `{channel}`) - resolved via `resolveAdUnitPath` before the lookup runs.
       */
      readonly adUnitPath: string;
    }

    export interface CleanupConfig {
      /**
       * The bidder that offers the special format.
       *
       * Optional - if omitted, cleanup always runs and skips the "did this bidder win the last
       * auction on this slot" gate. Use this for formats not served through a prebid bidder, e.g.
       * a GAM-only out-of-page slot cleaned up via {@link GamSlotDeletionMethod}.
       */
      readonly bidder?: prebidjs.BidderCode;

      /**
       * The domId of the slot on which the special format runs.
       */
      readonly domId: string;
      /**
       * The method how the special format should be cleaned up.
       */
      readonly deleteMethod: CSSDeletionMethod | JSDeletionMethod | GamSlotDeletionMethod;
    }
  }

  export namespace pubstack {
    export interface PubstackConfig extends IModuleConfig {
      /**
       * TagID from pubstack
       */
      readonly tagId: string;
    }
  }

  export namespace confiant {
    export interface ConfiantConfig extends IModuleConfig {
      /**
       * Confiant loads a single javascript file that contains all the configuration properties
       */
      readonly assetUrl: string;

      /**
       * Confiant has no defined purposes (state 2023-05-08) and some CMPs (Sourcepoint) exclude it from TC String.
       * This makes it impossible to check if consent is given or not.
       *
       * If Confiant decides to add a purpose, we can use this flag to immediately turn on the check again.
       * As a safeguard purpose-1 is mandatory to load confiant.
       *
       * @default false
       */
      readonly checkGVLID?: boolean;
    }
  }

  export namespace moliAnalytics {
    export interface MoliAnalyticsConfig extends IModuleConfig {
      /**
       *  Publisher identifier
       */
      readonly publisher: string;

      /**
       *  Data collection URL
       */
      readonly url: string;

      /**
       * Number of events to collect into a single call to handler or url. Defaults to 1
       */
      readonly batchSize?: number;

      /**
       * Time (in milliseconds) to wait before calling url with an incomplete batch (when
       *  fewer than batchSize events have been collected).
       * Defaults to 100
       */
      batchDelay?: number;
    }
  }

  /**
   * @see https://geoedge.com/
   */
  export namespace geoedge {
    export interface GeoEdgeModuleConfig extends IModuleConfig {
      /**
       * Your GeoEdge publisher key
       */
      readonly key: string;

      /**
       * Optional configuration for GeoEdge.
       */
      readonly cfg?: GeoEdgeConfig;

      /**
       * GeoEdge has no defined purposes (state 2025-09-24) and some CMPs (Sourcepoint, Consentmanager) exclude it from TC String.
       * This makes it impossible to check if consent is given or not.
       *
       * If GeoEdge decides to add a purpose, we can use this flag to immediately turn on the check again.
       * As a safeguard purpose-1 is mandatory to load geoedge.
       *
       * @default false
       */
      readonly checkGVLID?: boolean;
    }

    /**
     * In case you don't want to limit the demand sources monitored, you can leave those objects empty.
     *
     * @see https://helpcenter.geoedge.com/hc/en-us/articles/360029065811-Choosing-what-to-Monitor-Include-Exclude-specific-Advertisers#overview-0-0
     */
    export type GeoEdgeFilter = {
      /**
       * the key is either an advertiserId, AdSense id or `exclude`.
       */
      readonly [id: string | 'exclude']: boolean;
    };

    export interface GeoEdgeConfig {
      /**
       * To support any of the Prebid-compatible Header Bidding Libraries, you can set the name of
       * the module here.
       */
      readonly pbGlobal?: string;

      /**
       * Filter GAM advertiser ids. Use `exclude` as a key and set it to `true` if you want to
       * exclude advertisers instead of including them.
       *
       * In case you don't want to limit the demand sources monitored, you can leave those objects empty.
       */
      readonly advs?: GeoEdgeFilter;

      /**
       * Should be used in case you would like to monitor only AdX/AdSense connected to your Google Ad Manager account.
       * These id's need to be set under 'pubIds' (with the entire `ca-pub-xx…` string):
       *
       * In case you don't want to limit the demand sources monitored, you can leave those objects empty.
       */
      readonly pubIds?: GeoEdgeFilter;
    }
  }

  export namespace adex {
    export type AdexPartner = 'utiq';

    export interface AdexAppConfig {
      /**
       * key within the moli config keyValues in which the client type is defined
       */
      readonly clientTypeKey: string;
      /**
       * key within the moli config keyValues in which the advertising id can be found
       */
      readonly advertiserIdKey: string;
      /**
       * extra tag id for the mobile endpoint data if distinction is wanted/necessary
       */
      readonly adexMobileTagId?: string;
    }

    export type MappingDefinition =
      | MappingDefinitionToAdexString
      | MappingDefinitionToAdexNumber
      | MappingDefinitionToAdexMap
      | MappingDefinitionToAdexList;

    export type AdexListObject = { [key: string]: 1 };

    /**
     * Adex lists are not really lists. They consist of objects with the list items as keys, and the
     * literal 1 as value:
     *
     * @example
     * {
     *   "Automotive": 1,
     *   "Oldtimers": 1,
     *   "Car Repair": 1
     * }
     */
    export type AdexList = {
      [key: string]: AdexListObject;
    };

    export type AdexKeyValuePair = {
      [key: string]: string | number;
    };
    export type AdexKeyValueMap = {
      [key: string]: AdexKeyValuePair;
    };
    export type AdexKeyValues = AdexKeyValuePair | AdexKeyValueMap | AdexList;

    export interface ToAdexMapping {
      readonly key: string;
      readonly attribute: string;
    }

    export interface MappingDefinitionToAdexList extends ToAdexMapping {
      readonly adexValueType: 'list';
      readonly defaultValue?: Array<string>;
    }

    export interface MappingDefinitionToAdexMap extends ToAdexMapping {
      readonly adexValueType: 'map';
      readonly valueKey: string;
      readonly valueType: 'number' | 'string';
      readonly defaultValue?: number | string;
    }

    export interface MappingDefinitionToAdexNumber extends ToAdexMapping {
      readonly adexValueType: 'number';
      readonly defaultValue?: number;
    }

    export interface MappingDefinitionToAdexString extends ToAdexMapping {
      readonly adexValueType: 'string';
      readonly defaultValue?: string;
    }

    export interface AdexConfig extends IModuleConfig {
      /**
       * Provided by your ADEX account manager.
       */
      readonly adexCustomerId: string;

      /**
       * Provided by your ADEX account manager.
       */
      readonly adexTagId: string;

      /**
       * Name of the app (publisher code).
       */
      readonly appName: string;
      /**
       * For single page apps, enable spaMode. Tracking is then executed once per configuration cycle.
       * In regular mode, tracking is only executed once.
       */
      readonly spaMode: boolean;
      /**
       * extraction and conversion rules to produce Adex compatible data from key/value targeting.
       */
      readonly mappingDefinitions: Array<MappingDefinition>;
      /**
       * If there's an app version of the site, add the appConfig in order to make sure mobile data is sent to the Adex
       */
      readonly appConfig?: AdexAppConfig;

      /**
       * A list of partners where cookie matching calls should be performed.
       * @see https://api.theadex.com/collector/v1/docs/index.html#/Web%20Collection/get_d__customer___tag__i_2_gif
       */
      readonly enabledPartners?: AdexPartner[];
    }
  }

  export namespace blocklist {
    export type BlocklistEntry = {
      /**
       * A regex pattern for the complete href of the page
       */
      readonly pattern: string;

      /**
       * Defines how the pattern should be matched against the url
       *
       * - `regex` - transform the pattern into a regex and runs `regex.test(url)`
       * - `contains` - checks if the url contains the given pattern string
       * - `exact` - checks if the url exactly matches the given pattern string
       */
      readonly matchType: 'regex' | 'contains' | 'exact';
    };

    /**
     * A label blocklist entry that can be used to set a label dynamically during an ad pipeline run.
     *
     * ## Use cases
     *
     * Labels control various aspects of the ad pipeline, such as:
     * - ad slots that can be requested
     * - size configs that can be applied
     * - bidders that are active
     *
     * Adding labels dynamically based on url patterns allows us to control those aspects dynamically
     * through the ad tag configuration.
     */
    export type BlocklistLabelEntry = {
      /**
       * The label that is set if the url matches the label blocklist entry
       */
      readonly label: string;

      /**
       * The regex pattern for the complete href of the page
       */
      readonly pattern: string;

      /**
       * If set to true, the pattern is matched in reverse, meaning that if the url does not match the pattern,
       * the label will be set.
       *
       * This is useful for adding labels to all urls with certain exceptions, like the homepage or
       * a login page.
       */
      readonly reverseMatch?: boolean;

      /**
       * Defines how the pattern should be matched against the url
       *
       * - `regex` - transform the pattern into a regex and runs `regex.test(url)`
       * - `contains` - checks if the url contains the given pattern string
       * - `exact` - checks if the url exactly matches the given pattern string
       */
      readonly matchType: 'regex' | 'contains' | 'exact';
    };

    export type Blocklist = {
      /**
       * A list of blocklisted urls.
       *
       * The urls are matched against the ad request url and if a match is found, the ad pipeline
       * run is
       *
       * - either aborted (if the mode is `block`)
       * - or a key value is set (if the mode is `key-value`)
       */
      readonly urls: BlocklistEntry[];

      /**
       * Configuration to set labels dynamically during the ad pipeline run.
       * See [[BlocklistLabelEntry]] for more information.
       */
      readonly labels?: BlocklistLabelEntry[];
    };

    /**
     * A fixed set of blocklisted urls. Requires an ad tag update if new entries should be added
     */
    export type StaticBlocklistProvider = {
      readonly provider: 'static';

      readonly blocklist: Blocklist;
    };

    /**
     * The dynamic configuration provider that lets you update entries without updating the ad tag
     */
    export type DynamicBlocklistProvider = {
      readonly provider: 'dynamic';

      /**
       * Fetch the blocklist json from the specified endpoint
       */
      readonly endpoint: string;
    };

    export type BlocklistProvider = StaticBlocklistProvider | DynamicBlocklistProvider;

    export interface BlocklistUrlsBlockingConfig extends IModuleConfig {
      /**
       * `block` - this mode blocks ad requests entirely
       * `key-value` - sets a specified key value
       */
      readonly mode: 'block';

      /**
       * blocklist content
       */
      readonly blocklist: BlocklistProvider;
    }

    export interface BlocklistUrlsKeyValueConfig extends IModuleConfig {
      /**
       * `block` - this mode blocks ad requests entirely
       * `key-value` - sets a specified key value
       */
      readonly mode: 'key-value';

      readonly blocklist: BlocklistProvider;

      /**
       * The key that is used for the key value
       */
      readonly key: string;

      /**
       * The value that is sent when a URL is listed.
       *
       * default is `true`
       */
      readonly isBlocklistedValue?: string;
    }
  }

  export namespace stickyFooterAd {
    export type StickyFooterAdConfig = {
      readonly enabled: boolean;
      readonly mobileStickyDomId?: string;
      readonly desktopFloorAdDomId?: string;
      /**
       * Disable rendering the footer ad format for certain advertisers by specifying them here.
       * Most of the time you would use this for partners who ship their own special format or behaviour.
       *
       */
      readonly disallowedAdvertiserIds: number[];

      /**
       * Only applies to the mobile sticky ad. If true, the mobile sticky ad will remain hidden if initialized and only
       * set to `display: block` if an actual ad renders.
       *
       * Default is `false`
       */
      readonly initiallyHidden?: boolean;
    };
  }

  export namespace stickyFooterAdV2 {
    export type FooterDomIds = { [device in Device]?: string };

    export type StickyFooterAdConfig = {
      readonly enabled: boolean;
      readonly stickyFooterDomIds: FooterDomIds;

      /**
       * Disable rendering the footer ad format for certain advertisers by specifying them here.
       * Most of the time you would use this for partners who ship their own special format or behaviour.
       */
      readonly disallowedAdvertiserIds: number[];

      readonly closingButtonText?: string;
    };
  }

  export namespace skin {
    export interface SkinModuleConfig extends IModuleConfig {
      /**
       * A list of configurations. The first configuration with matching
       * format filters will be used.
       */
      readonly configs: SkinConfig[];
    }

    /**
     * If this filter is added to the list of filters, then it will always apply.
     * This filter is useful for "orchestration ad units" that don't serve ads, but
     * orchestrate a format. Examples are
     *
     * - `wallpaper_pixel`
     */
    export type AllFormatFilter = {
      readonly bidder: '*';
    };

    export type GumGumFormatFilter = {
      readonly bidder: typeof prebidjs.GumGum;

      /**
       * Stands for _ad id_ and contains the format delivered.
       *
       * - `59` = in-screen cascade (former mobile skin)
       * - `39` = in-screen expandable (mobile expandable)
       *
       * If not set, then the `auid` will not be considered for filtering.
       */
      readonly auid?: number;
    };

    /**
     * Azerion (fka Improve Digital) format filter
     */
    export type AzerionFormatFilter = {
      readonly bidder: typeof prebidjs.ImproveDigital;
    };

    export type DSPXFormatFilter = {
      readonly bidder: typeof prebidjs.DSPX;
    };

    export type VisxFormatFilter = {
      readonly bidder: typeof prebidjs.Visx;
    };

    /**
     * Partners buying skin demand via the Xandr platform
     *
     * @deprecated Xandr is now Microsoft Ads. Use {@link MicrosoftAdsFormatFilter} (`msft`) instead.
     */
    export type XandrFormatFilter = {
      readonly bidder: typeof prebidjs.AppNexusAst | typeof prebidjs.AppNexus;
    };

    /**
     * Partners buying skin demand via the Microsoft Ads (fka Xandr) platform
     */
    export type MicrosoftAdsFormatFilter = {
      readonly bidder: typeof prebidjs.MicrosoftAds;
    };

    /**
     * Partners buying skin demand via the Yieldlab platform
     */
    export type YieldlabFormatFilter = {
      readonly bidder: typeof prebidjs.Yieldlab;
    };

    export type FormatFilter =
      | AllFormatFilter
      | AzerionFormatFilter
      | GumGumFormatFilter
      | DSPXFormatFilter
      | VisxFormatFilter
      | YieldlabFormatFilter
      | MicrosoftAdsFormatFilter
      | XandrFormatFilter;

    export type SkinConfig = {
      /**
       * A list of filters. If one of the filter applies then this
       * configuration will be executed.
       */
      readonly formatFilter: FormatFilter[];

      /**
       * This is usually the dom id of the header ad slot.
       *
       * Some setups may have an ad slot only for the just premium skin.
       * This is the case if there are direct campaign formats for wallpapers
       * that require a DFP road block.
       */
      readonly skinAdSlotDomId: string;

      /**
       * dom ids of the ad slots that should not be requested when a just premium
       * skin appears in the bid responses.
       *
       * Depending on the wallpaperAdSlot these are usually skyscrapers left and right
       * and if there's a specific wallpaper ad slot the header as well.
       */
      readonly blockedAdSlotDomIds: string[];

      /**
       * if true, the ad slot will be set to display none
       */
      readonly hideSkinAdSlot: boolean;

      /**
       * if true, the blocked ad slots will be set to display: none
       */
      readonly hideBlockedSlots: boolean;

      /**
       * If the skin cpm comparison should be active, i.e. not only logging, but also preventing a skin render
       * if the other slots have a higher combined cpm.
       */
      readonly enableCpmComparison: boolean;

      /**
       * Selector for an (additional) ad slot container that should be set to display: none
       *
       * e.g. mobile-sticky ads have another container wrapped around the ad slot container itself which can be hidden like this:
       * hideBlockedSlotsSelector: '[data-ref="sticky-ad"]'
       */

      hideBlockedSlotsSelector?: string;

      /**
       * If set to true the ad slot that would load the skin is being destroyed.
       * This is useful only for ad slots that serve as a special "skin ad slot"
       * and have otherwise no other function.
       *
       * @default false
       */
      readonly destroySkinSlot?: boolean;

      /**
       * If set, the ad tag will add a page level targeting key value pair that can be used to
       * react if a skin configuration was applied or not
       *
       * The key value pair will only be added if a skin was detected and requested. You should
       * always
       */
      readonly targeting?: {
        /**
         * Will be set at the page level and can be used to check if a skin was applied.
         */
        readonly key: string;

        /**
         * The value that is set if a skin was detected and requested.
         *
         * @default is '1'
         */
        readonly value?: string;
      };
    };
  }

  export namespace stickyHeaderAd {
    /**
     * Configure intersection observer that controls the fade out behaviour
     */
    export type StickyHeaderFadeOutConfig = {
      /**
       * The recommendation is to use the first content slot DOM ID as a selector.
       *
       * Other values may be chosen if
       *
       * - no content slots available
       * - hide earlier based on another element
       *
       * Note: You can also use multiple selectors, e.g. `#content_1, #content_2`.  The first element that is found will be used.
       */
      readonly selector: string;

      /**
       * NOTE: this is a server generated config and can only contain static values, thus we pick only properties that
       *       are representable as JSON values.
       */
      readonly options?: Pick<IntersectionObserverInit, 'rootMargin' | 'threshold'>;
    };

    export interface StickyHeaderAdConfig extends IModuleConfig {
      /**
       * References the ad slot in the moli config
       */
      readonly headerAdDomId: string;

      /**
       * The class name, which triggers the fade out transition
       */
      readonly fadeOutClassName: string;

      /**
       * Optional configuration for publishers that have a navbar that hides on scroll or is not sticky.
       * If set, the ad slot will receive the `navbarHiddenClassName` class when the navbar is hidden.
       */
      readonly navbarConfig?: {
        /**
         * how to find the navbar element
         */
        readonly selector: string;

        /**
         * the class name that will be added to the ad slot when the navbar is hidden
         * If not provided a default will be used, which matches the CSS styling provided in this
         * project.
         *
         * @default '.h5v-header-ad--navbarHidden'
         */
        readonly navbarHiddenClassName?: string;
      };

      /**
       * If set to `true` this will additional remove the entire ad slot from the DOM
       * and not just `googletag.destorySlots([slot])`
       */
      readonly destroySlot?: boolean;

      /**
       * If set, setting css classes will be delayed by the amount of milliseconds
       * specified here.
       *
       * If `waitForRendering` is set to `true`, the timer starts after the ad has
       * been rendered.
       */
      readonly minVisibleDurationMs?: number;

      /**
       * By default, the first content position will be used; content_1 if available, or else content_2 and so on.
       * As soon as the ad slot is visible, the header ad slot will receive the `fadeOutClassName` class.
       *
       * Ad tags may customize this:
       *
       * - no content slots available
       * - hide earlier based on another element
       *
       * If `false` is specified, not intersection observer will be registered and the ad slot is always visible.
       * It's only recommended to use this, if there's no mobile sticky ad slot.
       */
      readonly fadeOutTrigger: StickyHeaderFadeOutConfig | false;

      /**
       * Disable rendering the footer ad format for certain advertisers by specifying them here.
       * Most of the time you would use this for partners who ship their own special format or behaviour.
       */
      readonly disallowedAdvertiserIds: number[];
    }
  }

  export namespace utiq {
    type ColorHexCode = `#${string}`;

    export interface UtiqIntegrationOps {
      /**
       * Utiq SDK automatically sends adtechpass as Google Secure Signals to Google Ad Manager (GAM),
       * firing the below code. From integration perspective you don’t have to do anything else.
       *
       * Your only pending action would be to enable the feature in Google Ad Manager UI.
       *
       * @see https://docs.utiq.com/docs/google-secure-signals
       */
      readonly disableGoogleSecureSignals?: boolean;
    }

    /**
     * The Utiq loader script can be configured using the Utiq.config object. The configuration object is a JavaScript
     * object that can be set up before the Utiq loader script is loaded. The configuration object is available under
     * the `Utiq.config` namespace.
     *
     * All the configuration options below are optional and can be omitted if not needed.
     *
     * ## Event Listeners
     *
     * Utiq made the design choice to add event listeners to the config object, which makes it impossible to configure them
     * server side. If a publisher wants to add event listeners, they have to do it in the client side code and make sure
     * that the ad tag or `requestAds` call is made after the event listener are added. Otherwise, the Utiq script might
     * already be available and not pick the listeners up.
     *
     * We merged the `Utiq.config` object with thhe `options` provided by the module to allow publishers to add additional
     * configuration options.
     *
     * ## Customization Options
     *
     * Those will be merged top level with any existing `customizationOptions` options.
     *
     * @see https://docs.utiq.com/docs/configuration-options
     * @see https://docs.utiq.com/docs/event-listeners
     */
    export interface UtiqConfigOptions {
      /**
       * If you need not to show Utiq separate pop-up, you will need to add CMP: "none" in Utiq.config. Use cases would
       * be not showing pop-up on Manage Utiq page, on Privacy Policy page and/or if you want to run an A/B testing.
       *
       * @see https://docs.utiq.com/docs/configuration-options#ConfigurationOptions-CMP
       */
      readonly CMP?: 'none';

      /**
       * You can configure Utiq SDK for various integration options with other marketing solutions.
       * @see https://docs.utiq.com/docs/configuration-options#ConfigurationOptions-integrations
       */
      readonly integrations?: UtiqIntegrationOps;

      /**
       * The Utiq loader configuration automatically detects the currently accessed host for setting up connections and
       * managing data. However, you can use a custom host for staging environments that do not fall under the CNAME setups
       * created for existing Utiq domains. The customUtiqHost configuration entry allows the use of a host different from
       * the one accessed when visiting a specific website.
       *
       * @see https://docs.utiq.com/docs/configuration-options#ConfigurationOptions-customUtiqHost
       */
      readonly customUtiqHost?: string;

      /**
       * You can configure the following Utiq pop-up customized styling: buttons background color, buttons text colors,
       * buttons corners radius and pop-up text colors.
       * @see https://docs.utiq.com/docs/configuration-options#ConfigurationOptions-customizationOptions
       */
      readonly customizationOptions?: {
        /**
         * **Configuration option for language**
         *
         * You can use the below configuration option if you need to dynamically change the default language of the text
         * generated by the dynamic `<div>`, e.g. if users have a language drop-down option.
         *
         * @see https://docs.utiq.com/docs/manage-utiq-page#ManageUtiqPage-Configurationoptionforlanguage
         */
        readonly customizationOptions?: 'en' | 'de' | 'it' | 'fr' | 'es';

        /**
         * @example `https://www.example.com/images/logo.svg`
         */
        readonly websiteLogoUrl?: string;

        readonly buttons: {
          readonly bodyColor: ColorHexCode;
          readonly textColor: ColorHexCode;
          readonly radius: number;
        };

        readonly hyperlinks?: {
          /** color hex code */
          readonly color?: ColorHexCode;
          /** color hex code */
          readonly colorOnHover?: ColorHexCode;
          /** @default `false` */
          readonly isUnderlined?: boolean;
        };

        /**
         * Text color of the pop-up content. This should be a HEX color code, e.g. #000000.
         */
        readonly contentTextColor: ColorHexCode;

        /**
         * **Optimize auto-scroll margin to domain list paragraph**
         *
         * Users may land on Manage Utiq page from either the Integrated Model or Separate pop-up Model, with a relevant
         * hyperlink, and they will be automatically scrolled to the domains list paragraph.
         *
         * In case you have any overlaying top menu, remaining in view when users scroll lower, you can use the below
         * configuration, to optimize the margin of the auto scroll, so that the paragraph title is visible.
         *
         * @see https://docs.utiq.com/docs/manage-utiq-page#ManageUtiqPage-Optimizeauto-scrollmargintodomainlistparagraph
         */
        readonly domainListAnchorMargin?: number;
      };

      /**
       * This configuration option allows to specify a custom origin (string value) for the Utiq consent manager script.
       * This is useful when the consent manager is hosted on a different domain than the one where the Utiq loader script
       * is loaded from. The value must be a valid origin, e.g. `https://subdomain.other-utiq-enabled-source-domain.com`.
       *
       * @see https://docs.utiq.com/docs/configuration-options#ConfigurationOptions-consentManagerOrigin
       */
      readonly consentManagerOrigin?: string;

      /**
       * When using the [Utiq Consent Manager](https://docs.utiq.com/docs/1b-consent-experience-utiq-separate-pop-up-model-u)
       * you can enable event tracking for the pop-up actions by adding a consentManagerDataLayer configuration.
       *
       * @see https://docs.utiq.com/docs/configuration-options#ConfigurationOptions-consentManagerDataLayer
       */
      readonly consentManagerDataLayer?: boolean;
    }

    export interface UtiqUserIdConfig {
      /**
       * Configuration for integrating UTIQ with Emetriq.
       */
      readonly emetriq?: {
        /**
         * SID (Site ID) for Emetriq integration.
         */
        readonly sid: string;
      };
    }

    /**
     * ## Utiq Configuration
     *
     * The configuration for the utiq module. Contains all utiq configuration properties as well as moli ad tag modules, too.
     */
    export interface UtiqConfig extends IModuleConfig {
      /**
       * Utiq loads a single javascript. It will only load if consent for **all** purposes is given.
       */
      readonly assetUrl?: string;

      /**
       * Optional TCF vendor ID that must have consent before Utiq is loaded.
       *
       * Use this when your CMP exposes Utiq activation via vendor consent.
       */
      readonly vendorId?: string;

      /**
       * The Utiq loader script can be configured using the Utiq.config object. The configuration object is a JavaScript
       * @see https://docs.utiq.com/docs/configuration-options
       */
      readonly options?: UtiqConfigOptions;

      /**
       * **Utiq Loading Delay Configuration**
       *
       * If you wish to delay the loading of the Utiq script, you can use the `delay` configuration option.
       * There are different ways to delay the loading of the Utiq script, but only one is currently supported:
       *
       * - `minAdRequests` (supported): This option allows you to specify the minimum number of ad requests that must be made before the Utiq script is loaded.
       * - `consent` (planned): 'existed'. If set to `existed`, the Utiq script will only be loaded if the user has already given consent for all purposes.
       *               This would mitigate the risk of overwhelming users with the Utiq pop-up if they have just seen the CMP pop-up.
       *
       */
      readonly delay?: {
        /**
         * Delaying the utiq script, must be explicitly enabled.
         */
        readonly enabled: boolean;
        /**
         * After which number of ad requests should the Utiq script be loaded.
         *
         * You can use this to slowly roll out Utiq to your users and to not overwhelm them with the Utiq pop-up.
         *
         * @default 0
         */
        readonly minAdRequests?: number;
      };

      /**
       * Configuration for integrating UTIQ with other user ID solutions.
       */
      readonly userIdConfig?: UtiqUserIdConfig;
    }
  }

  export namespace prebid_first_party_data {
    export type GptTargetingMapping = {
      /**
       * The `key` in the targeting map that contains the `cat` values.
       *
       * The targeting values should be an array of IAB content categories of the site.
       */
      readonly cat?: string;

      /**
       * The `key` in the targeting map that contains the `sectionCat` values.
       *
       * The targeting values should be an array of IAB content categories that describe the current section of the site.
       * If not defined, or if no key-value is set for this key on the current page, `cat` will be used as a fallback.
       */
      readonly sectionCat?: string;

      /**
       * The `key` in the targeting map that contains the `pageCat` values.
       *
       * The targeting values should be an array of IAB content categories that describe the current page or view of
       * the site. If not defined, or if no key-value is set for this key on the current page, `cat` will be used as
       * a fallback.
       */
      readonly pageCat?: string;

      /**
       * The `key` in the targeting map that contains the `iabV2` segment values.
       *
       * The targeting values should be an array of IABV2 content category ids that describe the current page or view of
       * the site. if not defined, we'll not set the data object.
       */
      readonly iabV2?: string;

      /**
       * The `key` in the targeting map that contains the `iabV3` segment values.
       *
       * The targeting values should be an array of IABV3 content category ids that describe the current page or view of
       * the site. if not defined, we'll not set the data object.
       */
      readonly iabV3?: string;
    };

    export interface PrebidFirstPartyDataModuleConfig extends IModuleConfig {
      /**
       * A static OpenRTB2 config that is merged with the dynamic settings from
       * the key value targetings
       */
      readonly staticPrebidFirstPartyData?: prebidjs.firstpartydata.PrebidFirstPartyData;

      /**
       * static mapping definitions for relevant OpenRTB 2.5 properties from
       * gpt targetings.
       *
       * Use this to extract dynamic values set via `moli.setTargeting()`.
       */
      readonly gptTargetingMappings?: GptTargetingMapping;

      /**
       * Name of the provider that is used in the site.content.data segments as provider name.
       * Usually, this is the name/domain of the publisher.
       *
       * https://docs.prebid.org/features/firstPartyData.html#segments-and-taxonomy
       */
      readonly iabDataProviderName?: string;
    }
  }

  export namespace emetriq {
    export type EmetriqModuleConfig = EmetriqAppConfig | EmetriqWebConfig;

    export type SyncDelay = number | 'pbjs';

    export interface IEmetriqModuleConfig extends IModuleConfig {
      /**
       * Defines a delay for the user-sync
       *
       * - `pbjs` (recommended)
       *    uses the prebid.js `auctionEnd` event to fire the user sync.
       * - `number`
       *    delay in `ms` before the script is loaded. Use this if prebid is not
       *    available
       *
       * @default if not set, there is no delay
       */
      readonly syncDelay?: SyncDelay;

      /**
       * Optional mapping definitions. Map values from the key-value targeting map
       * to a custom parameter that is sent to emetriq.
       */
      readonly customMappingDefinition?: EmetriqMappingDefinition[];

      /**
       * Optional configuration for login events
       * @see https://docs.xdn.emetriq.de/#event-import
       */
      readonly login?: EmetriqLoginEventConfig;
    }

    export interface EmetriqAppConfig extends IEmetriqModuleConfig {
      /**
       * inApp configuration
       * Required parameter for app tracking
       */
      readonly os: 'android' | 'ios';

      readonly sid: number;

      /**
       * App id of app store
       * @example `de.emetriq.exampleApp`
       */
      readonly appId: string;

      /**
       * Optional key within the merged targeting key-values
       * (`{ ...config.targeting.keyValues, ...runtime keyValues }`) whose value is sent as the
       * `keywords` parameter. Omitted from the tracking pixel when the key is unset or absent.
       *
       * The `link` parameter is no longer configurable — the app pixel always uses the current
       * page URL (`window.location.href`).
       *
       * @see the moli-ad-tag ADR `0008-emetriq-app-path-runtime-sourced-values`
       */
      readonly keywordsKey?: string;

      /**
       * Key within the moli config keyValues in which the advertising id can be found.
       *
       * Used to infer the `device_id` parameter.
       * > `device_id`: Optional. Mobile identifier (IDFA or ADID). In lower case.
       * > This field can be omitted if it is not possible to obtain the identifier.
       */
      readonly advertiserIdKey: string;

      /**
       * Configure additional identifiers
       *
       * @see https://doc.emetriq.de/#/profiling/identifiers
       */
      readonly additionalIdentifier?: EmetriqAdditionalIdentifier;

      /**
       * Additional parameters (i.e. hardfacts), which could be provided from a partner. (i.e. `gender=frau&age=25`)
       *
       * @see https://doc.emetriq.de/#/inapp/integration
       */
      readonly customKeywords?: Omit<EmetriqParams, 'sid'>;
    }

    export interface EmetriqWebConfig extends IEmetriqModuleConfig {
      /**
       * specifies that the emetriq js should be loaded
       */
      readonly os: 'web';

      /**
       * Global parameter on window
       */
      readonly _enqAdpParam: EmetriqParams;
    }

    export interface EmetriqLoginEventConfig {
      /**
       * This is a special ID assigned to the partner by emetriq.
       */
      readonly partner: string;

      /**
       * a `Base64` encoded `SHA-256` of user’s email address (in lower case and UTF-8 encoded). For event imports it is
       * necessary to URL encode it. See [Example GUID hashing](https://docs.xdn.emetriq.de/#hashing) for comparing your implementation with expected results.
       *
       * @see https://docs.xdn.emetriq.de/#hashing
       */
      readonly guid?: string;
    }

    export type EmetriqMappingDefinition = {
      /**
       * custom parameter provided to emetriq
       */
      readonly param: EmetriqCustomParam;

      /**
       * key matching a key-value in the targeting object, that contains the param
       * value for emetriq.
       *
       * string arrays will be mapped to a single, comma separated string.
       *
       * If a key is not available in the targeting map, it will be ommited.
       */
      readonly key: string;
    };
  }

  export namespace identitylink {
    export interface IdentityLinkModuleConfig extends IModuleConfig {
      /**
       * The launchPadID references a bunch of services from LiveRamp that are
       * loaded dynamically.
       *
       * It is used to load the script from the LiveRamp CDN at https://launchpad-wrapper.privacymanager.io
       *
       * @example `f865e2a1-5e8f-4011-ae31-079cbb0b1d8e`
       * @see https://launch.liveramp.com/launchpad/[launchPadId]
       * @see https://launchpad-wrapper.privacymanager.io/[launchPadId]/launchpad-liveramp.js
       */
      readonly launchPadId: string;

      /**
       * sha1, sha256, and md5 hashes of the user's email address.
       *
       * From the docs
       *
       * > While the ATS script only needs one hash to create the envelope, we highly recommend providing the ATS Library with
       * > all three email hash types to get the best match rate. If you are only able to provide one hash, use SHA256 for
       * > EU/EAA and SHA1 for U.S.
       *
       * Ordering seems important.
       *
       * - "EMAIL_HASH_SHA1",
       * - "EMAIL_HASH_SHA256",
       * - "EMAIL_HASH_MD5"
       */
      readonly hashedEmailAddresses: string[];
    }
  }

  export namespace intentiq {
    /**
     * ## IntentIQ module configuration
     *
     * Configures **both** IntentIQ prebid integration points from this single config: the
     * `intentIqId` userId provider and the `iiqAnalytics` analytics adapter. IntentIQ requires the
     * two to share one config object, so the module builds one and passes it to both - the
     * analytics adapter is not configured in `MoliConfig.prebid.analyticAdapters`, and the userId
     * entry is not authored in `MoliConfig.prebid.config.userSync`. The module is the only writer
     * of either.
     *
     * The analytics adapter is enabled whenever this module is enabled - there is no separate
     * toggle, since analytics without the matching userId config reports nothing useful.
     *
     * @example
     * ```json
     * {
     *   "intentiq": {
     *     "enabled": true,
     *     "partner": 123456,
     *     "gamParameterName": "intent_iq_group"
     *   }
     * }
     * ```
     *
     * @see https://docs.prebid.org/dev-docs/modules/userid-submodules/intentiq.html
     */
    export interface IntentIqModuleConfig extends IModuleConfig {
      /**
       * Partner ID assigned by IntentIQ.
       */
      readonly partner: number;

      /**
       * Comma-separated list of browser names (lowercase) that should be excluded from identity
       * resolution, e.g. `'chrome,safari'`.
       *
       * Named `browserBlockList` (not `browserBlackList`) - we avoid non-inclusive terminology in
       * our own naming. The underlying prebid `intentIqId`/`iiqAnalytics` params still use
       * `browserBlackList`, since that's IntentIQ's own third-party API field name and out of our
       * control; this module translates between the two at runtime.
       */
      readonly browserBlockList?: string;

      /**
       * GAM targeting key used to pass the A/B group. Defaults to `'intent_iq_group'` in prebid.
       *
       * If set, the module passes `window.googletag` as the `gamObjectReference` so the IntentIQ
       * userId submodule can set the targeting key itself.
       */
      readonly gamParameterName?: string;

      /**
       * Percentage of users placed in the WITH_IIQ (group A) cohort. Accepts 0-100. Defaults to 95
       * in prebid. Only used when `ABTestingConfigurationSource` is `'percentage'` or `'IIQServer'`.
       */
      readonly abPercentage?: number;

      /**
       * Determines how the A/B test group is assigned. Defaults to `'IIQServer'` in prebid.
       */
      readonly ABTestingConfigurationSource?: prebidjs.userSync.IntentIqABConfigSource;

      /**
       * Explicit A/B group override. Only used when `ABTestingConfigurationSource` is `'group'`.
       */
      readonly group?: 'A' | 'B';

      /**
       * Optional URL of IntentIQ's alternative raw CDN tag script. If set, the module loads this
       * script in an init step. This is not a prebid configuration field.
       */
      readonly scriptUrl?: string;

      /**
       * If `true`, the module calls `pbjs.refreshUserIds({ submoduleNames: ['intentIqId'] })` right
       * after it merged the `intentIqId` userId provider into the prebid config. Absent or `false`
       * means no refresh.
       *
       * The refresh covers **only** `intentIqId` and only runs after the module's own merge. It works
       * around a race in Prebid.js < 11.40.0, where the userId module could initialize before the
       * merge and never pick up `intentIqId`. Prebid.js 11.40.0 fixed this upstream
       * (https://github.com/prebid/Prebid.js/pull/15691).
       *
       * Set by highfivve-portal based on the Prebid.js version of the distribution. The ad tag does
       * not check the Prebid.js version itself.
       *
       * Temporary: will be removed once all distributions are on Prebid.js >= 11.40.0.
       */
      readonly refreshUserIds?: boolean;

      /**
       * The IntentIQ Bidders: bidder codes that receive the IntentIQ id. Computed by
       * highfivve-portal (active bidders minus an operator-chosen exclusion, see highfivve-portal
       * ADR 0041) and never authored by hand. Includes bidder aliases and PBS bidder aliases, which
       * is why this is a plain `string[]` rather than `prebidjs.BidderCode[]`.
       *
       * A **non-empty** list turns on two things - there is no other flag. First, the `intentIqId`
       * userId provider gets `bidders`, so only these bidders receive the IntentIQ EID. Second, the
       * Manual Win Report: the shared IntentIQ config object gets `manualWinReportEnabled: true`,
       * so the `iiqAnalytics` adapter stops reporting wins itself, and the module reports wins of
       * these bidders only, on prebid's `bidWon` event, via
       * `window.intentIqAnalyticsAdapter_<partner>.reportExternalWin`.
       *
       * Absent or empty means every bidder gets the IntentIQ id and the `iiqAnalytics` adapter
       * reports every win itself.
       *
       * @example
       * ```json
       * {
       *   "intentiq": {
       *     "enabled": true,
       *     "partner": 123456,
       *     "bidders": ["appnexus", "criteo", "pubmatic"]
       *   }
       * }
       * ```
       */
      readonly bidders?: string[];

      /**
       * Storage settings for the userId provider. `type` and `name` are always `html5` /
       * `intentIqId` and cannot be configured.
       */
      readonly storage?: {
        /**
         * How long (in days) the id is stored. Defaults to `0`.
         */
        readonly expires?: number;

        /**
         * How long (in seconds) before the id is refreshed. Defaults to `0`.
         */
        readonly refreshInSeconds?: number;
      };
    }
  }

  export namespace yield_optimization {
    export type YieldOptimizationConfigProvider = 'none' | 'static' | 'dynamic';

    /**
     * Available options to configure yield optimization
     */
    export type YieldOptimizationConfig =
      NoYieldOptimizationConfig | StaticYieldOptimizationConfig | DynamicYieldOptimizationConfig;

    export type IYieldOptimizationConfig = IModuleConfig & {
      readonly provider: YieldOptimizationConfigProvider;
    };

    /**
     * No key values will be applied. The system is inactive.
     */
    export type NoYieldOptimizationConfig = IYieldOptimizationConfig & {
      readonly provider: 'none';
    };

    /**
     * A static configuration for all ad units. This is to emulate server requests
     */
    export type StaticYieldOptimizationConfig = IYieldOptimizationConfig & {
      readonly provider: 'static';

      readonly config: AdunitPriceRulesResponse;
    };

    /**
     * A dynamic configuration
     */
    export type DynamicYieldOptimizationConfig = IYieldOptimizationConfig & {
      readonly provider: 'dynamic';

      /**
       * URL to a json config file that contains a list of AdUnitPriceRules.
       */
      readonly configEndpoint: string;

      /**
       * AdUnitPaths that don't need the yield optimization. Add all adUnits that are not configured in the server.
       */
      readonly excludedAdUnitPaths: string[];

      /**
       * How to determine a dynamic floor price based on previous bids/cpms.
       */
      readonly dynamicFloorPrices?: DynamicFloorPricesConfig;
    };

    export interface DynamicFloorPricesConfig {
      readonly strategy: DynamicFloorPriceStrategy;
      /**
       * The calculated floor price will be rounded down according to the configured steps in cents.
       * E.g. if the floor price is 0.46 and the roundingStepsInCents is 5, the floor price will be 0.45.
       */
      readonly roundingStepsInCents: number;
      /**
       * The maximum price rule in cents that is configured in GAM (at the moment 5 Cents).
       */
      readonly maxPriceRuleInCents?: number;
      /**
       * The maximum price rule in cents that is configured in GAM (at the moment 500 Cents).
       */
      readonly minPriceRuleInCents?: number;
    }

    /**
     * Defines the strategy used to determine the dynamic floor price based on bid CPMs in the last auctions on the same position.
     *
     * Available strategies:
     * - 'max': Selects the highest previous bid CPM.
     * - 'min': Selects the lowest previous bid CPM.
     * - 'second-highest': Selects the second highest bid CPM.
     */
    export type DynamicFloorPriceStrategy = 'max' | 'min' | 'second-highest';

    export type PriceRules = {
      /**
       * The ad unit that is being configured along with a price that was selected from the server
       */
      readonly [adUnitPath: string]: MoliRuntime.yield_optimization.PriceRule;
    };

    /**
     * Response from the yield optimization server
     */
    export type AdunitPriceRulesResponse = {
      readonly rules: PriceRules;
      /**
       * the browser that was detected on the backend.
       * @example Chrome
       */
      readonly browser?: string;
    };
  }

  export namespace lazyload {
    export interface LazyLoadModuleConfig extends IModuleConfig {
      readonly slots: LazyLoadModuleSlotsConfig[];
      readonly buckets: LazyLoadModuleBucketsConfig[];
      readonly infiniteSlots?: InfiniteSlotsSelector[];
    }

    type LazyLoadModuleOptionsType = {
      /**
       * The element that is used as the viewport for checking visibility of the target.
       * Must be the ancestor of the target. Defaults to the browser viewport if not specified or if null.
       */
      readonly rootId?: string;

      /**
       * Margin around the root. Can have values similar to the CSS margin property,
       * e.g. "10px 20px 30px 40px". The values can be percentages.
       * This set of values serves to grow or shrink each side of the root element's bounding box
       * before computing intersections. Defaults to all zeros.
       */
      readonly rootMargin?: string;

      /**
       * Either a single number or an array of numbers which indicate at what percentage
       * of the target's visibility the observer's callback should be executed.
       * If you only want to detect when visibility passes the 50% mark, you can use a value of 0.5.
       * If you want the callback to run every time visibility passes another 25%,
       * you would specify the array [0, 0.25, 0.5, 0.75, 1].
       * The default is 0 (meaning as soon as even one pixel is visible, the callback will be run).
       * A value of 1.0 means that the threshold isn't considered passed until every pixel is visible.
       */
      readonly threshold?: number;
    };

    export type LazyLoadModuleSlotsConfig = {
      /**
       * DomIds that should be observed for lazy loading
       */
      readonly domIds: string[];
      readonly options: LazyLoadModuleOptionsType;
    };

    export type LazyLoadModuleBucketsConfig = {
      /**
       * Buckets that should be observed for lazy loading
       */
      readonly bucket: string;

      /**
       * This ID identifies the DOM element that should be observed
       * by the intersection observer.
       */
      readonly observedDomId: string;
      readonly options: LazyLoadModuleOptionsType;
    };

    export type InfiniteSlotsSelector = {
      /**
       * CSS selector for divs in the document that should be considered as infinite loading slots
       */
      readonly selector: string;

      /**
       * Options for the IntersectionObserver
       */
      readonly options: LazyLoadModuleOptionsType;
    };
  }

  export namespace zeotap {
    /**
     * Used to specify which keys to extract from moli's targeting (key/value pairs) and which key then to use in the
     * Zeotap request URL.
     *
     * For example, if you want to transfer a key/value pair with the key `xyz` to Zeotap under the name `abc`, the
     * respective DataKeyValue object would be:
     *
     * ```ts
     * const transferXyz: DataKeyValue = {
     *   keyValueKey: 'xyz',
     *   parameterKey: 'abc'
     * }
     * ```ts
     */
    export type DataKeyValue = {
      keyValueKey: string;
      parameterKey: string;
    };

    /**
     * Used to specify key/value pairs that will disable data collection (i.e. disable loading the Zeotap script).
     *
     * For example, if you want to disable data collection on sensitive content like medical content, the respective
     * ExclusionKeyValue object could look like this:
     *
     * ```ts
     * const excludeMedical: ExclusionKeyValue = {
     *   keyValueKey: 'contentType',
     *   disableOnValue: 'MedicalTopic'
     * }
     * ```
     */
    export type ExclusionKeyValue = {
      keyValueKey: string;
      disableOnValue: string;
    };

    export interface ZeotapModuleConfig extends IModuleConfig {
      /**
       * Points to the Zeotap script, containing only env, eventType and zdid parameters. The other parameters (country
       * code, idp, hashed email address, and custom parameters) are added through configuration parameters.
       *
       * @example //spl.zeotap.com/mapper.js?env=mWeb&eventType=pageview&zdid=1337
       */
      readonly assetUrl: string;

      /**
       * Optional Alpha-ISO3 country code, e.g. "DEU". If empty, Zeotap will guess the country from the requests's IP
       * address.
       */
      readonly countryCode?: string;

      /**
       * sha-256 hash of the user's email address. If you pass an email address here, the idplus module will be activated.
       */
      readonly hashedEmailAddress?: string;

      /**
       * The mode defines if the Zeotap script can be loaded repeatedly with updated parameters (in spa/single page
       * application mode) or just once (for sever side rendered pages, mode = default).
       */
      readonly mode: 'spa' | 'default';

      /**
       * Specifies which keys to extract from moli's targeting (key/value pairs) and which key then to use to transfer the
       * extracted data in the Zeotap request URL.
       */
      readonly dataKeyValues: Array<DataKeyValue>;

      /**
       * Specifies which key/value pairs should prevent the Zeotap script from being loaded, e.g. to prevent data collection
       * in pages with sensitive topics such as medical/health content.
       */
      readonly exclusionKeyValues: Array<ExclusionKeyValue>;
    }
  }

  /**
   * Configuration types for the ROQAD Cookie Sync module (`configKey: roqad`).
   *
   * ROQAD receives all page data as query parameters on the sync URL. The fixed
   * parameters (`zdid`, `env`, `eventType`, `publisher_name`, `partner_dom`, `z_e_sha2_l`) are set
   * by the module itself; additional parameters are derived from key-values via
   * {@link RoqadParameterMapping}s.
   */
  export namespace roqad {
    /**
     * A ROQAD Parameter Mapping that reads one key-value and writes it as a string URL parameter.
     *
     * Multi-valued key-values (arrays) are sent as a comma-separated list, with every element
     * URL-encoded individually. Empty elements are dropped before joining.
     *
     * Empty values never reach the sync URL - the parameter is omitted entirely instead of being
     * sent empty. Values that are sent are not trimmed.
     *
     * @example
     * ```json
     * { "roqadValueType": "string", "key": "channel", "parameter": "category", "defaultValue": "none" }
     * ```
     */
    export interface RoqadStringParameterMapping {
      /**
       * Discriminator for the mapping type. Currently only `string` exists.
       */
      readonly roqadValueType: 'string';

      /**
       * The key-value key to read. Targeting key-values (`targeting.keyValues` in the config) and
       * runtime key-values (`moli.setTargeting`) are merged; runtime key-values take precedence.
       */
      readonly key: string;

      /**
       * The name of the URL parameter that is sent to ROQAD.
       */
      readonly parameter: string;

      /**
       * Value used if the key-value is empty - not set, `null`, a blank string, an empty array
       * or an array whose elements are all blank.
       *
       * If not set, or blank itself, the parameter is omitted in that case.
       */
      readonly defaultValue?: string;
    }

    /**
     * A rule that turns one page key-value into one ROQAD Cookie Sync URL parameter.
     *
     * Discriminated by `roqadValueType`. Currently only {@link RoqadStringParameterMapping} exists.
     */
    export type RoqadParameterMapping = RoqadStringParameterMapping;

    /**
     * How the ROQAD Cookie Sync is performed.
     *
     * - `mapper` - loads ROQAD's `mapper.js` as a script tag. The script reads the TCF consent from
     *   the CMP itself. Every sync leaves a script tag and a `<div>` in the page.
     * - `pixel` - loads the sync URL directly in a hidden iframe and passes the TCF consent as URL
     *   parameters. The previous iframe is removed on every sync. Recommended for single page
     *   applications.
     */
    export type RoqadSyncMethod = 'mapper' | 'pixel';

    /**
     * Which parts of the page URL are sent as `partner_dom` parameter.
     *
     * - `path` - origin and path, e.g. `https://www.example.com/news/article`. Query string and
     *   fragment are dropped, as they may carry user data such as `token` or `user_id` that ROQAD
     *   must not receive.
     * - `href` - `window.location.href`, the full page URL including query string and fragment.
     *
     * Credentials in the URL (`https://user:pass@...`) are never sent with `path`.
     */
    export type RoqadPartnerDom = 'href' | 'path';

    /**
     * ## ROQAD Cookie Sync module configuration
     *
     * The country is sent as `ctry`: `targeting.geo.country` if set, otherwise the country
     * detected from the browser timezone. It is only sent as an uppercase ISO 3166-1 alpha-2
     * code; any other value is omitted so that ROQAD derives the country from the request IP.
     *
     * @example
     * ```json
     * {
     *   "enabled": true,
     *   "zdid": "1234",
     *   "publisherName": "example-publisher",
     *   "syncMethod": "pixel",
     *   "partnerDom": "path",
     *   "mappingDefinitions": [
     *     { "roqadValueType": "string", "key": "channel", "parameter": "category" }
     *   ]
     * }
     * ```
     */
    export interface RoqadModuleConfig extends IModuleConfig {
      /**
       * The ROQAD / zeotap data source id. Sent as `zdid` parameter.
       *
       * Must not be blank. A blank value is a configuration error: the module is not activated
       * and logs an error instead of firing a sync ROQAD cannot attribute.
       */
      readonly zdid: string;

      /**
       * The publisher name as agreed with ROQAD. Sent as `publisher_name` parameter.
       *
       * Must not be blank, like `zdid`.
       */
      readonly publisherName: string;

      /**
       * How the ROQAD Cookie Sync is performed. Use `pixel` for single page applications.
       *
       * @default 'mapper'
       * @see RoqadSyncMethod
       */
      readonly syncMethod?: RoqadSyncMethod;

      /**
       * Which parts of the page URL are sent as `partner_dom` parameter. Any value other than
       * `href` is treated as `path`, so a typo never leaks the query string.
       *
       * @default 'path'
       * @see RoqadPartnerDom
       */
      readonly partnerDom?: RoqadPartnerDom;

      /**
       * Mappings from key-values to additional ROQAD URL parameters.
       */
      readonly mappingDefinitions: ReadonlyArray<RoqadParameterMapping>;
    }
  }

  export namespace interstitial {
    export type InterstitialModuleConfig = {
      readonly enabled: boolean;
      readonly interstitialDomId: string;

      /**
       * Disable rendering the custom interstitial ad format for certain advertisers by specifying them here.
       * Most of the time you would use this for partners who ship their own special format or behaviour.
       */
      readonly disallowedAdvertiserIds: number[];

      /**
       * Interstitial is automatically closed after a certain time.
       */
      readonly closeAutomaticallyAfterMs?: number;
    };
  }

  export namespace custom {
    export interface CustomScriptConfig {
      /**
       * Loading conditions based on labels.
       */
      readonly labelAll?: string[];
      /**
       * Loading conditions based on labels.
       */
      readonly labelAny?: string[];

      /**
       * URL of an external script to be loaded, injected as `<script src>`.
       *
       * Optional: omit `src` to inject a tag with no `src` attribute at all, driven entirely by {@link attributes}
       * — e.g. a Consentmanager-blocked `type="text/plain"` `cmplazyload` tag whose real URL lives in
       * `data-cmp-src`, which the CMP unblocks once consent is granted. An empty `src` is deliberately avoided: it
       * resolves against the document URL and can trigger a spurious request for the page itself.
       */
      readonly src?: string;

      /**
       * Additional attributes for the script tag.
       */
      readonly attributes?: {
        /**
         * Additional attributes to be added to the script tag.
         *
         * @example
         * ```ts
         * {
         *   'data-custom-attribute': 'value',
         *   'type': 'text/javascript'
         * }
         * ```
         */
        readonly [attributeName: string]: string;
      };

      /**
       * Consent requirements for loading the script.
       */
      readonly consent?: {
        /**
         * validate GVL (general vendor id) via tcf2api interface
         */
        cmpApi: 'tcf';

        /**
         * A valid GVL vendor id.
         * @see https://vendorlist.consensu.org/v3/vendor-list.json
         * @see https://iabeurope.eu/vendor-list-tcf/
         */
        vendorId: string;
      };
    }

    /**
     * ## Custom Module Configuration
     *
     * This module configuration allows the execute arbitrary javascript code.
     * Late this may be extended to add arbitrary styles.
     */
    export interface CustomModuleConfig extends IModuleConfig {
      /**
       * Inline JavaScript code that will be executed once per requestAds.
       */
      readonly inlineJs?: {
        /**
         * The JavaScript code to be executed.
         */
        readonly code: string;
      };

      /**
       * List of external scripts to be loaded.
       */
      readonly scripts?: CustomScriptConfig[];
    }
  }

  export namespace styles {
    export interface StylesConfig extends IModuleConfig {
      /**
       * Full, precomputed absolute URL to the publisher's stylesheet. moli-ad-tag injects this
       * verbatim via a `<link rel="stylesheet">` - no URL-building logic happens here.
       */
      readonly href: string;
    }
  }

  /**
   * ## Inline AI
   *
   * Loads the [Inline AI](https://getinline.tech) widget SDK and drives its placement rendering
   * via the SDK's own command queue (`window.InlineAI.cmd`), gated on TCF Purpose 1 consent.
   *
   * @see docs/adr/0010-inline-ai-placement-mode-scoping-via-labels.md for why per-placement mode
   *      scoping reuses {@link LabelCondition} instead of a bespoke `modes` field.
   */
  export namespace inlineAi {
    /**
     * See CONTEXT.md glossary entry "Inline AI Integration Mode".
     */
    export type InlineAiIntegrationMode = 'auto' | 'programmatic' | 'hybrid';

    /**
     * Where a placement is inserted relative to its target element.
     */
    export type InlineAiInjectionLocation = 'above' | 'below' | 'prepend' | 'append';

    /** A single viewport-range override for a placement's container size. */
    export type InlineAiBreakpoint = {
      readonly minViewportWidth?: number;
      readonly maxViewportWidth?: number;
      readonly width?: string;
      readonly height?: string;
    };

    export type InlineAiOverlayType = 'modal' | 'drawer';
    export type InlineAiOpenOverlayOn = 'onQuerySubmit' | 'onFocus';

    /** A single viewport-range override for the search overlay's appearance. */
    export type InlineAiOverlayBreakpoint = {
      readonly minViewportWidth?: number;
      readonly maxViewportWidth?: number;
      readonly overlayType?: InlineAiOverlayType;
      readonly backdropOpacity?: number;
      readonly openOverlayOn?: InlineAiOpenOverlayOn;
    };

    export type InlineAiInputShape = 'pill' | 'rounded-rectangle';
    export type InlineAiSuggestedQuestionsMode = 'animated' | 'static';
    export type InlineAiTypographySource = 'inherit-from-website' | 'inherit-from-theme';
    export type InlineAiInjectionStrategy = 'default' | 'distribute-evenly' | 'manual';
    export type InlineAiFabHorizontalPosition = 'left' | 'right' | 'center';

    /**
     * Tag-name-plus-attribute matcher for targeting elements without a stable id or class.
     */
    export type InlineAiDynamicTarget = {
      /** The only required field - e.g. `'div'`, `'article'`. */
      readonly tagName: string;
      /** Omit to match any element with the given tag name. */
      readonly attributeName?: string;
      /** Required when `attributeName` is set. Exact match, not a substring match. */
      readonly attributeValue?: string;
      /** Selects the Nth match (0-indexed). Defaults to `0`. */
      readonly elementIndex?: number;
    };

    /**
     * Where and how large a targeted placement renders. Exactly one of `containerId`,
     * `selector`, or `dynamic` should be set; the plain string shorthand on
     * {@link InlineAiPlacementTargetOrId} is equivalent to `{ containerId }`.
     */
    export type InlineAiPlacementTarget = {
      readonly containerId?: string;
      readonly selector?: string;
      readonly dynamic?: InlineAiDynamicTarget;
      readonly location?: InlineAiInjectionLocation;
      readonly width?: string;
      readonly maxWidth?: string;
      readonly height?: string;
      readonly maxHeight?: string;
      /** The placement only renders when at least one entry matches the current viewport. */
      readonly breakpoints?: InlineAiBreakpoint[];
    };

    /** String shorthand is equivalent to `{ containerId: string }`. */
    export type InlineAiPlacementTargetOrId = string | InlineAiPlacementTarget;

    /** Extra target fields accepted only by the `single-question` placement. */
    export type InlineAiSingleQuestionTarget =
      | string
      | (InlineAiPlacementTarget & {
          /** Maximum number of question pills to inject, regardless of article length. */
          readonly injectionLimit?: number;
          readonly injectionStrategy?: InlineAiInjectionStrategy;
          /** `1` skips the first paragraph and starts injecting from the second. */
          readonly injectionSelectorOffset?: number;
          readonly typographySource?: InlineAiTypographySource;
          /**
           * Manual pin point for a single question pill, distinct from `dynamic`: `selector`
           * (or `containerId`) picks the scan root to distribute pills across, `anchorInjection`
           * pins one pill to a specific element found within that root. Only meaningful together
           * with `injectionStrategy: 'manual'` - undocumented in InlineAI's public docs but
           * vendor-confirmed for this use case.
           */
          readonly anchorInjection?: InlineAiDynamicTarget;
        });

    export type InlineAiFabPosition = {
      readonly horizontalPosition?: InlineAiFabHorizontalPosition;
      /** Applies when `horizontalPosition` is `'left'` or `'center'`. */
      readonly leftOffset?: string;
      /** Applies when `horizontalPosition` is `'right'` or `'center'`. */
      readonly rightOffset?: string;
      readonly bottomOffset?: string;
      readonly maxWidth?: string;
    };

    /** Options shared by every placement that can open the search overlay. */
    export type InlineAiSearchOverlayOptions = {
      readonly placeholder?: string;
      readonly overlayType?: InlineAiOverlayType;
      readonly backdropOpacity?: number;
      readonly openOverlayOn?: InlineAiOpenOverlayOn;
      readonly shouldShowSuggestedQuestions?: boolean;
      readonly suggestedQuestionsMode?: InlineAiSuggestedQuestionsMode;
      readonly typographySource?: InlineAiTypographySource;
      /** The most specific (narrowest range) matching entry wins. */
      readonly overlayBreakpoints?: InlineAiOverlayBreakpoint[];
    };

    export type InlineAiSearchFabOptions = InlineAiSearchOverlayOptions & {
      readonly fabPosition?: InlineAiFabPosition;
      readonly shape?: InlineAiInputShape;
    };

    export type InlineAiSearchEmbedOptions = InlineAiSearchOverlayOptions & {
      readonly shape?: InlineAiInputShape;
    };

    export type InlineAiSearchIconOptions = InlineAiSearchOverlayOptions & {
      readonly label?: string;
      /** Defaults to showing the icon. */
      readonly shouldShowIcon?: boolean;
      readonly buttonWidth?: string;
      readonly buttonHeight?: string;
      readonly maxWidth?: string;
      readonly maxHeight?: string;
    };

    /** Fields shared by every placement, regardless of type. */
    export type InlineAiPlacementConfigBase = {
      /**
       * Our own free-form log/debug identifier for this placement - distinct from moli's
       * `domId`, since a placement's DOM target is the separate `target` field below.
       */
      readonly name: string;

      /**
       * Scopes this placement to a subset of the ad pipeline's active labels. To scope a
       * placement to one {@link InlineAiIntegrationMode}, set up the mode name as a static
       * label in the highfivve portal and reference it here (e.g. `{ labelAll: ['hybrid'] }`).
       * Only consulted in `programmatic`/`hybrid` mode - never in `auto`.
       */
      readonly labelCondition?: LabelCondition;
    };

    /** Sticky sidebar panel with a floating trigger. Body-level: no target. */
    export type InlineAiWidgetPlacementConfig = InlineAiPlacementConfigBase & {
      readonly type: 'widget';
    };

    /** Floating search action button. Body-level: no target. */
    export type InlineAiSearchFabPlacementConfig = InlineAiPlacementConfigBase & {
      readonly type: 'search-fab';
      readonly options?: InlineAiSearchFabOptions;
    };

    /** Full-width search input bar rendered inside a container. */
    export type InlineAiSearchEmbedPlacementConfig = InlineAiPlacementConfigBase & {
      readonly type: 'search-embed';
      readonly target: InlineAiPlacementTargetOrId;
      readonly options?: InlineAiSearchEmbedOptions;
    };

    /** Compact icon/button that opens the search overlay. */
    export type InlineAiSearchIconPlacementConfig = InlineAiPlacementConfigBase & {
      readonly type: 'search-icon';
      readonly target: InlineAiPlacementTargetOrId;
      readonly options?: InlineAiSearchIconOptions;
    };

    /** AI-generated summary block for article content. */
    export type InlineAiKeyTakeawaysPlacementConfig = InlineAiPlacementConfigBase & {
      readonly type: 'key-takeaways';
      readonly target: InlineAiPlacementTargetOrId;
    };

    /** In-content question pills distributed across paragraphs. */
    export type InlineAiSingleQuestionPlacementConfig = InlineAiPlacementConfigBase & {
      readonly type: 'single-question';
      readonly target: InlineAiSingleQuestionTarget;
    };

    /** Generic AI content block rendered into a container. */
    export type InlineAiBasicEmbedPlacementConfig = InlineAiPlacementConfigBase & {
      readonly type: 'basic-embed';
      readonly target: InlineAiPlacementTargetOrId;
    };

    /**
     * Discriminated on `type`, using the InlineAI SDK's own literal string placement values.
     */
    export type InlineAiPlacementConfig =
      | InlineAiWidgetPlacementConfig
      | InlineAiSearchFabPlacementConfig
      | InlineAiSearchEmbedPlacementConfig
      | InlineAiSearchIconPlacementConfig
      | InlineAiKeyTakeawaysPlacementConfig
      | InlineAiSingleQuestionPlacementConfig
      | InlineAiBasicEmbedPlacementConfig;

    export interface InlineAiModuleConfig extends IModuleConfig {
      readonly publisherId: string;

      /**
       * See CONTEXT.md glossary entry "Inline AI Integration Mode" for what each mode pushes
       * onto the InlineAI command queue.
       */
      readonly mode: InlineAiIntegrationMode;

      /**
       * URL of the InlineAI SDK script. The module appends `?key={publisherId}`.
       */
      readonly scriptUrl: string;

      /**
       * Ignored entirely in `auto` mode - the InlineAI dashboard owns all rendering then.
       */
      readonly placements?: InlineAiPlacementConfig[];
    }
  }

  export interface ModulesConfig {
    readonly adex?: Overridable<adex.AdexConfig>;
    readonly adReload?: Overridable<adreload.AdReloadModuleConfig>;
    readonly blocklist?: Overridable<
      blocklist.BlocklistUrlsBlockingConfig | blocklist.BlocklistUrlsKeyValueConfig
    >;
    readonly cleanup?: Overridable<cleanup.CleanupModuleConfig>;
    readonly custom?: Overridable<custom.CustomModuleConfig>;
    readonly confiant?: Overridable<confiant.ConfiantConfig>;
    readonly emetriq?: Overridable<emetriq.EmetriqModuleConfig>;
    readonly geoedge?: Overridable<geoedge.GeoEdgeModuleConfig>;
    readonly identitylink?: Overridable<identitylink.IdentityLinkModuleConfig>;
    readonly inlineAi?: Overridable<inlineAi.InlineAiModuleConfig>;
    readonly intentiq?: Overridable<intentiq.IntentIqModuleConfig>;
    readonly pubstack?: Overridable<pubstack.PubstackConfig>;
    readonly roqad?: Overridable<roqad.RoqadModuleConfig>;
    readonly skin?: Overridable<skin.SkinModuleConfig>;
    readonly stickyHeaderAd?: Overridable<stickyHeaderAd.StickyHeaderAdConfig>;
    readonly utiq?: Overridable<utiq.UtiqConfig>;
    readonly prebidFirstPartyData?: Overridable<prebid_first_party_data.PrebidFirstPartyDataModuleConfig>;
    readonly yieldOptimization?: Overridable<yield_optimization.YieldOptimizationConfig>;
    readonly stickyFooterAd?: Overridable<stickyFooterAd.StickyFooterAdConfig>;
    readonly stickyFooterAdV2?: Overridable<stickyFooterAdV2.StickyFooterAdConfig>;
    readonly lazyload?: Overridable<lazyload.LazyLoadModuleConfig>;
    readonly zeotap?: Overridable<zeotap.ZeotapModuleConfig>;
    readonly interstitial?: Overridable<interstitial.InterstitialModuleConfig>;
    readonly moliAnalytics?: Overridable<moliAnalytics.MoliAnalyticsConfig>;
    readonly styles?: Overridable<styles.StylesConfig>;
  }
}

/**
 * ## Moli Configuration
 *
 * Contains the configuration for the ad tag that is served from a backend.
 */
export interface MoliConfig {
  /**
   * The version of the ad tag. This is used to identify the version of the ad tag
   * that is served to the client. This is useful for debugging purposes.
   */
  readonly version?: string;

  readonly configVersion?: MoliConfigVersion;

  /**
   * default is `gam`
   */
  readonly adServer?: AdServer;

  /**
   * If set to true, ads will immediately requested after the ad tag is loaded.
   * This is usually called `instant` mode.
   *
   * Set this to `false` if the publisher calls `moli.requestAds()` on their and, because they need to
   *
   * 1. configure additional parameters via the `set*` and `add*` API on the `moli` global
   * 2. want to defer ad loading to a certain point
   *
   * We call this the `publisherMode`
   *
   * @default `false` (publisherMode)
   */
  readonly requestAds?: boolean;

  /**
   * Set the domain on which this ad tag runs. This should be the "top private domain", which is the `subdomain` + `public prefix`.
   * The notion "top private domain" comes from the Google Guava library.
   *
   * In general, it's recommended to set the domain in the ad tag configuration. As a fallback, the ad tag tries to
   * extract the top private domain, but with a very limited implementation. This also fails if the ad tag is called
   * on other domains such as google.transl or in iframe integrations.
   *
   * #### Ad Unit Path Variables
   *
   * The `domain` will be used in the `adUnitPathVariables`. A domain set via `setAdUnitPathVariables` takes precedences over
   * the ad tag config. If neither `domain` is set in the config, nor provided via `setAdUnitPathVariables`, we make a best
   * effort guess via `window.location.hostname`.
   *
   * #### Label
   *
   * If set, the `domain` will also be added as a label.
   *
   * #### Why ?
   *
   * The `domain` is part of the ad unit path and used for targeting certain bidders that work on a per-domain basis.
   *
   * #### Examples
   *
   * - `example.com` - the most common domain
   * - `example.co.uk` - some country TLDs span the last two segments
   * - `myblog.github.io` - github.io is a public suffix and subdomains are separate domains
   * - `my-sub-domain.my-domain.com` - my domain is not in the publc_suffix_list.dat , but I still use subdomains for different sites
   *
   * @see https://www.npmjs.com/package/parse-domain npm package for root domain parsing
   * @see https://publicsuffix.org/list/public_suffix_list.dat a list of all public suffixes
   * @see https://github.com/google/guava/wiki/InternetDomainNameExplained detailed explanation for TLD, public suffix and registry suffix
   */
  readonly domain?: string;

  /** all possible ad slots */
  readonly slots: AdSlot[];

  /**
   * Optional configuration for single page
   */
  readonly spa?: spa.SinglePageAppConfig;

  /** supply chain object */
  readonly schain: schain.SupplyChainConfig;

  /** optional key-value targeting for DFP */
  targeting?: googleAdManager.Targeting;

  /**
   * Label configuration to support "responsive" ads.
   * This is an alternative solution to custom () => DfpSlotSize[] functions and is taken
   * from prebid.js.
   *
   * https://prebid.org/dev-docs/publisher-api-reference.html#setConfig-Configure-Responsive-Ads
   */
  labelSizeConfig?: sizeConfigs.LabelSizeConfigEntry[];

  readonly consent?: consent.ConsentConfig;

  /** optional prebid configuration */
  readonly prebid?: headerbidding.PrebidConfig;

  /** Amazon A9 headerbidding configuration */
  readonly a9?: headerbidding.A9Config;

  /**
   * Configure optimization through the global auction context
   */
  readonly globalAuctionContext?: auction.GlobalAuctionContextConfig;

  /**
   * #### Module configuration
   *
   * Optional module configuration. Every module must be enabled individually and has its own configuration.
   * A module may the access its configuration via the `moli` configuration. This is very similar to how prebid handles
   * module configuration.
   */
  readonly modules?: modules.ModulesConfig;

  /**
   * Configure bucketing behaviour
   */
  readonly buckets?: bucket.GlobalBucketConfig;

  /**
   * Google Publisher Tag configuration
   */
  readonly gpt?: {
    /**
     * GPT page settings configuration.
     */
    pageSettingsConfig?: googletag.GptPageSettingsConfig;
  };

  /**
   * #### Bridge Configuration
   *
   * The ad tag supports a postMessage protocol to communicate with other javascript inside an iframe.
   *
   * The most common use case, is to trigger ads from within a creative that is served in an iframe, e.g. for backfill
   * implementations or "post-bid".
   *
   * If enabled and configured a listener will be attached to the current `window` object that listens for messages.
   */
  readonly bridge?: bridge.BridgeConfig;
}
