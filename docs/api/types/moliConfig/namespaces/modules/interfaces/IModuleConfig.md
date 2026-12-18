# Interface: IModuleConfig

> - [`AdReloadModuleConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/adreload/interfaces/AdReloadModuleConfig.md)
> - [`CleanupModuleConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/cleanup/interfaces/CleanupModuleConfig.md)
> - [`PubstackConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/pubstack/interfaces/PubstackConfig.md)
> - [`ConfiantConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/confiant/interfaces/ConfiantConfig.md)
> - [`MoliAnalyticsConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/moliAnalytics/interfaces/MoliAnalyticsConfig.md)
> - [`GeoEdgeModuleConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/geoedge/interfaces/GeoEdgeModuleConfig.md)
> - [`AdexConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/adex/interfaces/AdexConfig.md)
> - [`BlocklistUrlsBlockingConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/blocklist/interfaces/BlocklistUrlsBlockingConfig.md)
> - [`BlocklistUrlsKeyValueConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/blocklist/interfaces/BlocklistUrlsKeyValueConfig.md)
> - [`SkinModuleConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/skin/interfaces/SkinModuleConfig.md)
> - [`StickyHeaderAdConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/stickyHeaderAd/interfaces/StickyHeaderAdConfig.md)
> - [`UtiqConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/utiq/interfaces/UtiqConfig.md)
> - [`PrebidFirstPartyDataModuleConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/prebid_first_party_data/interfaces/PrebidFirstPartyDataModuleConfig.md)
> - [`IEmetriqModuleConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/emetriq/interfaces/IEmetriqModuleConfig.md)
> - [`IdentityLinkModuleConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/identitylink/interfaces/IdentityLinkModuleConfig.md)
> - [`IntentIqModuleConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/intentiq/interfaces/IntentIqModuleConfig.md)
> - [`LazyLoadModuleConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/lazyload/interfaces/LazyLoadModuleConfig.md)
> - [`ZeotapModuleConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/zeotap/interfaces/ZeotapModuleConfig.md)
> - [`RoqadModuleConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/roqad/interfaces/RoqadModuleConfig.md)
> - [`CustomModuleConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/custom/interfaces/CustomModuleConfig.md)
> - [`StylesConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/styles/interfaces/StylesConfig.md)
> - [`InlineAiModuleConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/inlineAi/interfaces/InlineAiModuleConfig.md)

## Extended by

## Properties

### enabled

> `readonly` **enabled**: `boolean`

If set to true the module will be enabled.

***

### labelCondition?

> `readonly` `optional` **labelCondition**: `LabelCondition`

Optional configuration to activate the module only if the specific label conditions are met.
