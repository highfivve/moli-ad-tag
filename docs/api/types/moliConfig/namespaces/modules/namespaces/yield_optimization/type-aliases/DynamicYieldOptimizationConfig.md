# Type Alias: DynamicYieldOptimizationConfig

> > **DynamicYieldOptimizationConfig**: [`IYieldOptimizationConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/yield_optimization/type-aliases/IYieldOptimizationConfig.md) & `object`

A dynamic configuration

## Type declaration

### configEndpoint

> `readonly` **configEndpoint**: `string`

URL to a json config file that contains a list of AdUnitPriceRules.

### dynamicFloorPrices?

> `readonly` `optional` **dynamicFloorPrices**: [`DynamicFloorPricesConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/yield_optimization/interfaces/DynamicFloorPricesConfig.md)

How to determine a dynamic floor price based on previous bids/cpms.

### excludedAdUnitPaths

> `readonly` **excludedAdUnitPaths**: `string`[]

AdUnitPaths that don't need the yield optimization. Add all adUnits that are not configured in the server.

### provider

> `readonly` **provider**: `"dynamic"`
