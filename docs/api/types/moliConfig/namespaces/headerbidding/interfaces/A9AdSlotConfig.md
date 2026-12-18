# Interface: A9AdSlotConfig

> Most of the a9 configuration is derived from the [[IAdSlot]] definition that provides
> the configuration.

- `slotID` - is defined by the slot `domId`
- `slotName` - is defined by the slot `adUnitPath`
- `sizes` - is defined by the slot `sizes`

## See

[[apstag.ISlot]] internal A9 apstag documentation.

## Properties

### labelAll?

> `readonly` `optional` **labelAll**: `string`[]

Filter ad slot based on the given labels

***

### labelAny?

> `readonly` `optional` **labelAny**: `string`[]

Filter ad slot based on the given labels

***

### mediaType?

> `readonly` `optional` **mediaType**: `"video"` \| `"display"`

Optional media type (default to display)

***

### slotNamePathDepth?

> `readonly` `optional` **slotNamePathDepth**: [`A9SlotNamePathDepth`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/headerbidding/type-aliases/A9SlotNamePathDepth.md)

Optional configuration of the maximum depth for the slotName path of this adSlot. (overrides the value in the global a9 config)
