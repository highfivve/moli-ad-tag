# Interface: A9Config

> > `readonly` **cmpTimeout**: `number`

## Properties

### cmpTimeout

timeout for the cmp provider to return a consent string

***

### enableFloorPrices?

> `readonly` `optional` **enableFloorPrices**: `boolean`

If set to true the yield optimization floor price will be sent to amazon.

default: false

***

### enabled?

> `readonly` `optional` **enabled**: `boolean`

Disable Amazon TAM / A9 integration

#### Default

```ts
true
```

***

### floorPriceCurrency?

> `readonly` `optional` **floorPriceCurrency**: `Currency`

Configure the floor price currency. Will be mandatory once the feature is out of beta.

***

### labelAll?

> `readonly` `optional` **labelAll**: `string`[]

Add conditions to disable a9 for certain pages.
Note that this is a global setting and will disable a9 for all ad slots.

NOTE: single page applications are not supported yet. The aps script is loaded initially.
      If the first page view does not load the aps script, it will never be loaded for the
      entire session.

***

### pubID

> `readonly` **pubID**: `string`

publisher ID

***

### publisherAudience?

> `readonly` `optional` **publisherAudience**: [`A9PublisherAudienceConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/headerbidding/interfaces/A9PublisherAudienceConfig.md)

Configure the Amazon _Publisher Audiences_ feature.

***

### schainNode?

> `readonly` `optional` **schainNode**: `ISupplyChainNode`

Supply Chain Object for Amazon TAM

Recently Amazon TAM asked partners to remove the Amazon TAM specific node as it is not required anymore.

***

### scriptUrl?

> `readonly` `optional` **scriptUrl**: `string`

Defaults to //c.amazon-adsystem.com/aax2/apstag.js

***

### slotNamePathDepth?

> `readonly` `optional` **slotNamePathDepth**: [`A9SlotNamePathDepth`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/headerbidding/type-aliases/A9SlotNamePathDepth.md)

Configure the maximum depth for all slotName paths in a9 requests.

***

### supportedSizes?

> `readonly` `optional` **supportedSizes**: [`SlotSize`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/googleAdManager/type-aliases/SlotSize.md)[]

all sizes that requests will be made for and are supported by a9.

default: requesting all sizes that are defined in the adSlot configuration.

***

### timeout

> `readonly` **timeout**: `number`

bids timeout for a9
