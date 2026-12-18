# Interface: SlotDefinition\<S\>

> Combines the moli slot configuration (`Moli.AdSlot`) along with the actual `googletag.IAdSlot` definition.

This model lets you work with the materialized slot (`googletag.IAdSlot`), while having access to the
configuration settings from the `Moli.AdSlot` definition.

It also contains meta information that are being added in the `prepareRequestAds` phase.

## Type Parameters

• **S** *extends* [`AdSlot`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/interfaces/AdSlot.md) = [`AdSlot`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/interfaces/AdSlot.md)

## Properties

### adSlot

> `readonly` **adSlot**: `IAdSlot`

The actual dfp slot returned by `googletag.defineSlot` or `googletag.defineOutOfPageSlot`

***

### filterSupportedSizes

> `readonly` **filterSupportedSizes**: [`FilterSupportedSizes`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliRuntime/namespaces/MoliRuntime/type-aliases/FilterSupportedSizes.md)

A function from the slot-local sizeConfig provided to filter the sizes provided by the slot

***

### moliSlot

> `readonly` **moliSlot**: `S`

The moli adSlot configuration

***

### prebidFloorPrice?

> `optional` **prebidFloorPrice**: `number`

The floor price in EUR to hand to the prebid floors module, if any.

This is deliberately separate from `priceRule.floorprice`: a price rule may carry a header
bidding floor (`pbFloor`) that is not its price ladder rung, and it may carry no price at
all. The yield optimization module resolves `pbFloor ?? floorprice` once and sets this
alongside `priceRule`, so `prebid.ts` never has to learn the response schema.
`undefined` means "no floor for prebid", which is not the same as a floor of `0`.

A9 / Amazon TAM deliberately ignores this and keeps using `priceRule.floorprice`.

***

### priceRule?

> `optional` **priceRule**: [`PriceRule`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliRuntime/namespaces/MoliRuntime/namespaces/yield_optimization/interfaces/PriceRule.md)

An optional price rule associated with this ad slot.

This may be added by some step in the prepareRequestAds phase.
