# Interface: GptPreAuctionConfig

> https://docs.prebid.org/dev-docs/modules/gpt-pre-auction.html

## See

## Properties

### customGptSlotMatching()?

> `readonly` `optional` **customGptSlotMatching**: (`gptSlotObj`) => `boolean`

GPT slot matching function should match the customSlotMatching function sent to `setTargetingForGptAsync`

#### Parameters

• **gptSlotObj**: `any`

#### Returns

`boolean`

***

### customPbAdSlot()?

> `readonly` `optional` **customPbAdSlot**: (`adUnitCode`, `adServerSlot`) => `string`

Custom PB AdSlot function

#### Parameters

• **adUnitCode**: `string`

• **adServerSlot**: `string`

#### Returns

`string`

***

### enabled?

> `readonly` `optional` **enabled**: `boolean`

allows turning off of module. Default value is true

***

### mcmEnabled?

> `readonly` `optional` **mcmEnabled**: `boolean`

Removes extra network IDs when Multiple Customer Management is active.
Default is false.
