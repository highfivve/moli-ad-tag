# Type Alias: ViewabilityOverrideCondition

> > **ViewabilityOverrideCondition**: `object`

A predicate on a single Viewability Override entry. Compared against the slot's live
Format Targeting Value (`slot.getTargeting(formatKey)`) at `trackSlot()` time - no
cross-module lookup required, works uniformly for anchor and interstitial slots.

Multiple fields on one condition are ANDed together; OR is expressed by adding another
entry to the [ViewabilityOverrides](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/adreload/type-aliases/ViewabilityOverrides.md) list, not by this condition itself.

## Type declaration

### format?

> `readonly` `optional` **format**: [`FormatTargetingValue`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/googleAdManager/type-aliases/FormatTargetingValue.md)
