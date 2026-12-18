# Interface: ITimeoutDataProviderModule

> The timeout RTD module enables publishers to set rules that determine the timeout based on certain features.
> It supports rules dynamically retrieved from a timeout provider as well as rules set directly via configuration.

## See

https://docs.prebid.org/dev-docs/modules/timeoutRtdProvider.html

## Extends

- [`IDataProvider`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/realtimedata/interfaces/IDataProvider.md)

## Properties

### name

> `readonly` **name**: `"timeout"`

***

### params

> `readonly` **params**: `object`

#### endpoint

> `readonly` **endpoint**: `object`

#### endpoint.url

> `readonly` **url**: `string`

***

### waitForIt

> `readonly` **waitForIt**: `boolean`

Setting this value to true flags this RTD module as “important” enough to wait the full auction delay period.
Once all such RTD modules have returned, the auction will proceed even if there are other RTD modules that have not yet responded.

#### Default

`false`

#### Inherited from

[`IDataProvider`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/realtimedata/interfaces/IDataProvider.md).[`waitForIt`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/realtimedata/interfaces/IDataProvider.md#waitforit)
