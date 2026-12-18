# Interface: IAdagioDataProviderModule

> This module can be used in combination with Adagio Bid Adapter (SSP) and/or with Adagio prebid server endpoint.
> It computes and collects data required to leverage Adagio viewability and attention prediction engine.

> Disclosure: This module loads external code that is not open source and has not been reviewed by Prebid.org.

NOTE: This is available since prebid 9.6.0 and is recommended

## See

https://docs.prebid.org/dev-docs/modules/adagioRtdProvider.html

## Extends

- [`IDataProvider`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/realtimedata/interfaces/IDataProvider.md)

## Properties

### name

> `readonly` **name**: `"adagio"`

***

### params

> `readonly` **params**: `object`

#### organizationId

> `readonly` **organizationId**: `string`

Account id provided by Adagio.

#### placementSource?

> `readonly` `optional` **placementSource**: `"ortb"` \| `"code"` \| `"gpid"`

Programmatically set the `ortb2Imp.ext.data.placement` signal based on location.
Possible values: ortb (default), code, gpid.

#### site

> `readonly` **site**: `string`

Account site name provided by Adagio.

***

### waitForIt

> `readonly` **waitForIt**: `boolean`

Setting this value to true flags this RTD module as “important” enough to wait the full auction delay period.
Once all such RTD modules have returned, the auction will proceed even if there are other RTD modules that have not yet responded.

#### Default

`false`

#### Inherited from

[`IDataProvider`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/realtimedata/interfaces/IDataProvider.md).[`waitForIt`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/realtimedata/interfaces/IDataProvider.md#waitforit)
