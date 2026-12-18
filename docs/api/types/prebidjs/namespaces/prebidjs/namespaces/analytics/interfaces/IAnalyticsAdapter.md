# Interface: IAnalyticsAdapter\<T\>

> https://docs.prebid.org/dev-docs/publisher-api-reference/enableAnalytics.html

## See

## Extended by

- [`IGenericAnalyticsAdapter`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/analytics/interfaces/IGenericAnalyticsAdapter.md)
- [`IAgmaAnalyticsAdapter`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/analytics/interfaces/IAgmaAnalyticsAdapter.md)
- [`IAdagioAnalyticsAdapter`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/analytics/interfaces/IAdagioAnalyticsAdapter.md)
- [`IGoogleAnalyticsAdapter`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/analytics/interfaces/IGoogleAnalyticsAdapter.md)
- [`IIntentIqAnalyticsAdapter`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/analytics/interfaces/IIntentIqAnalyticsAdapter.md)

## Type Parameters

• **T**

## Properties

### excludeEvents?

> `readonly` `optional` **excludeEvents**: `string`[]

Event blocklist; if provided, these events will not be forwarded to the adapter

***

### includeEvents?

> `readonly` `optional` **includeEvents**: `string`[]

Event include list; if provided, only these events will be forwarded to the adapter

***

### options

> `readonly` **options**: `T`

Adapter specific options

***

### provider

> `readonly` **provider**: `"adagio"` \| `"agma"` \| `"ga"` \| `"generic"` \| `"iiqAnalytics"`

Analytics adapter code
