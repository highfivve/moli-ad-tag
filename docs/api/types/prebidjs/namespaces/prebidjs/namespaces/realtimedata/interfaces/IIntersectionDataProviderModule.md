# Interface: IIntersectionDataProviderModule

> The Intersection module provides intersection for ad slots on the page using Intersection Observer API.

## See

 - https://docs.prebid.org/dev-docs/modules/intersectionRtdProvider.html
 - https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API

## Extends

- [`IDataProvider`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/realtimedata/interfaces/IDataProvider.md)

## Properties

### name

> `readonly` **name**: `"intersection"`

***

### waitForIt

> `readonly` **waitForIt**: `boolean`

Setting this value to true flags this RTD module as “important” enough to wait the full auction delay period.
Once all such RTD modules have returned, the auction will proceed even if there are other RTD modules that have not yet responded.

#### Default

`false`

#### Inherited from

[`IDataProvider`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/realtimedata/interfaces/IDataProvider.md).[`waitForIt`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/realtimedata/interfaces/IDataProvider.md#waitforit)
