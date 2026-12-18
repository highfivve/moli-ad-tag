# Interface: IGeolocationDataProviderModule

> The Geolocation module lets publishers get user’s precise location with their permissions. The first permission
> that is needed is directly asked from site’s navigator alert. Then if site has installed a
> CMP (Consent Management Platform), this module checks the geolocation permission from consent data.

The module provides Geolocation coords using the [Geolocation API](https://developer.mozilla.org/en-US/docs/Web/API/Geolocation_API).

## See

 - https://docs.prebid.org/dev-docs/modules/geolocationRtdProvider.html
 - https://developer.mozilla.org/en-US/docs/Web/API/Geolocation_API

## Extends

- [`IDataProvider`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/realtimedata/interfaces/IDataProvider.md)

## Properties

### name

> `readonly` **name**: `"geolocation"`

***

### params

> `readonly` **params**: `object`

#### requestPermission

> `readonly` **requestPermission**: `boolean`

If the module should ask for permission to access geo data

***

### waitForIt

> `readonly` **waitForIt**: `boolean`

Setting this value to true flags this RTD module as “important” enough to wait the full auction delay period.
Once all such RTD modules have returned, the auction will proceed even if there are other RTD modules that have not yet responded.

#### Default

`false`

#### Inherited from

[`IDataProvider`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/realtimedata/interfaces/IDataProvider.md).[`waitForIt`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/realtimedata/interfaces/IDataProvider.md#waitforit)
