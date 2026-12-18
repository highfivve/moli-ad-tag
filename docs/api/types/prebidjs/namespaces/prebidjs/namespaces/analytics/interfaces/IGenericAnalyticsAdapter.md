# Interface: IGenericAnalyticsAdapter

> https://docs.prebid.org/dev-docs/publisher-api-reference/enableAnalytics.html

## See

## Extends

- [`IAnalyticsAdapter`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/analytics/interfaces/IAnalyticsAdapter.md)\<[`IGenericAnalyticsAdapterOptions`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/analytics/interfaces/IGenericAnalyticsAdapterOptions.md)\>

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

> `readonly` **options**: [`IGenericAnalyticsAdapterOptions`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/analytics/interfaces/IGenericAnalyticsAdapterOptions.md)

Adapter specific options

#### Inherited from

[`IAnalyticsAdapter`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/analytics/interfaces/IAnalyticsAdapter.md).[`options`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/analytics/interfaces/IAnalyticsAdapter.md#options)

***

### provider

> `readonly` **provider**: `"generic"`

Analytics adapter code

#### Overrides

[`IAnalyticsAdapter`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/analytics/interfaces/IAnalyticsAdapter.md).[`provider`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/analytics/interfaces/IAnalyticsAdapter.md#provider)
