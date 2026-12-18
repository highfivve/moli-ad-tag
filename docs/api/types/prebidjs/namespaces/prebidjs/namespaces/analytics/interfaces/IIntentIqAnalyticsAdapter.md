# Interface: IIntentIqAnalyticsAdapter

> `iiqAnalytics` analytics adapter. Enabled by the `intentiq` module - never authored in
> `MoliConfig.prebid.analyticAdapters`, which is why it is not part of
> `ConfigurableAnalyticsAdapter`.

Its options are the very same `userSync.IIntentIqConfig` object the module passes to the
`intentIqId` userId submodule. IntentIQ requires both to share one object.

## See

 - https://github.com/prebid/Prebid.js/blob/master/modules/intentIqAnalyticsAdapter.ts
 - https://docs.prebid.org/dev-docs/analytics/intentiq.html

## Extends

- [`IAnalyticsAdapter`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/analytics/interfaces/IAnalyticsAdapter.md)\<[`IIntentIqConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/userSync/interfaces/IIntentIqConfig.md)\>

## Properties

### excludeEvents?

> `readonly` `optional` **excludeEvents**: `string`[]

Event blocklist; if provided, these events will not be forwarded to the adapter

#### Inherited from

[`IAnalyticsAdapter`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/analytics/interfaces/IAnalyticsAdapter.md).[`excludeEvents`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/analytics/interfaces/IAnalyticsAdapter.md#excludeevents)

***

### includeEvents?

> `readonly` `optional` **includeEvents**: `string`[]

Event include list; if provided, only these events will be forwarded to the adapter

#### Inherited from

[`IAnalyticsAdapter`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/analytics/interfaces/IAnalyticsAdapter.md).[`includeEvents`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/analytics/interfaces/IAnalyticsAdapter.md#includeevents)

***

### options

> `readonly` **options**: [`IIntentIqConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/userSync/interfaces/IIntentIqConfig.md)

Adapter specific options

#### Inherited from

[`IAnalyticsAdapter`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/analytics/interfaces/IAnalyticsAdapter.md).[`options`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/analytics/interfaces/IAnalyticsAdapter.md#options)

***

### provider

> `readonly` **provider**: `"iiqAnalytics"`

Analytics adapter code

#### Overrides

[`IAnalyticsAdapter`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/analytics/interfaces/IAnalyticsAdapter.md).[`provider`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/analytics/interfaces/IAnalyticsAdapter.md#provider)
