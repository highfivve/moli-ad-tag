# Interface: IDataProvider

> All of the modules that fall under the [Real-Time Data (RTD) category](https://docs.prebid.org/dev-docs/modules/index.html#real-time-data-providers)
> conform to a consistent set of publisher controls. The pub can choose to run multiple RTD modules, define an
> overall amount of time they’re willing to wait for results, and even flag some of the modules as being more
> "important" than others.

## See

 - https://docs.prebid.org/dev-docs/publisher-api-reference/setConfig.html#setConfig-realTimeData
 - https://docs.prebid.org/dev-docs/modules/index.html#real-time-data-providers

## Extended by

- [`IGeolocationDataProviderModule`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/realtimedata/interfaces/IGeolocationDataProviderModule.md)
- [`ITimeoutDataProviderModule`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/realtimedata/interfaces/ITimeoutDataProviderModule.md)
- [`IIntersectionDataProviderModule`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/realtimedata/interfaces/IIntersectionDataProviderModule.md)
- [`IConfiantDataProviderModule`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/realtimedata/interfaces/IConfiantDataProviderModule.md)
- [`IAdagioDataProviderModule`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/realtimedata/interfaces/IAdagioDataProviderModule.md)

## Properties

### waitForIt

> `readonly` **waitForIt**: `boolean`

Setting this value to true flags this RTD module as “important” enough to wait the full auction delay period.
Once all such RTD modules have returned, the auction will proceed even if there are other RTD modules that have not yet responded.

#### Default

`false`
