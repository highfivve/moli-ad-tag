# Interface: PrebidAdSlotContext

> Context for creating a dynamic `PrebidAdSlotConfig`. Grants access to certain values
> from the `MoliConfig` to configure prebid bidder params.

**Use cases**

* key-value targeting in prebid params

## Properties

### ~~floorPrice~~

> `readonly` **floorPrice**: `undefined` \| `number`

Floor price in EUR

#### Deprecated

use `priceRule?.floorprice` instead

***

### isMobile

> `readonly` **isMobile**: `boolean`

true if `labels` does not contain 'desktop'

***

### keyValues

> `readonly` **keyValues**: [`KeyValueMap`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/googleAdManager/interfaces/KeyValueMap.md)

Access key-values

***

### labels

> `readonly` **labels**: `string`[]

all supported labels

***

### priceRule?

> `readonly` `optional` **priceRule**: [`PriceRule`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliRuntime/namespaces/MoliRuntime/namespaces/yield_optimization/interfaces/PriceRule.md)

A unified pricing rule if available for this ad slot
