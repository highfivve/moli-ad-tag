# Interface: IAdagioAnalyticsAdapter

> https://docs.prebid.org/dev-docs/analytics/adagio.html

## See

## Extends

- [`IAnalyticsAdapter`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/analytics/interfaces/IAnalyticsAdapter.md)\<[`IAdagioAnalyticsAdapterOptions`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/analytics/interfaces/IAdagioAnalyticsAdapterOptions.md)\>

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

> `readonly` **options**: [`IAdagioAnalyticsAdapterOptions`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/analytics/interfaces/IAdagioAnalyticsAdapterOptions.md)

Adapter specific options

#### Inherited from

[`IAnalyticsAdapter`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/analytics/interfaces/IAnalyticsAdapter.md).[`options`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/analytics/interfaces/IAnalyticsAdapter.md#options)

***

### provider

> `readonly` **provider**: `"adagio"`

Analytics adapter code

#### Overrides

[`IAnalyticsAdapter`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/analytics/interfaces/IAnalyticsAdapter.md).[`provider`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/analytics/interfaces/IAnalyticsAdapter.md#provider)
