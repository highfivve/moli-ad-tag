# Type Alias: ViewabilityOverrideEntryBase

> > **ViewabilityOverrideEntryBase**: `object`

## Type declaration

### conditions?

> `optional` **conditions**: [`ViewabilityOverrideCondition`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/adreload/type-aliases/ViewabilityOverrideCondition.md)

Restricts this entry to slots whose live Format Targeting Value matches. Omitted means
"always matches" - see [ViewabilityOverrides](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/adreload/type-aliases/ViewabilityOverrides.md) for how the entry list is resolved.

### refreshBucket?

> `optional` **refreshBucket**: `boolean`

An optional bucket that is used to refresh the ad slot and all other ad slots in the same bucket.
This is mainly used for the skin ad format, that requires the entire 'page' bucket to be refreshed,
if the wallpaper_pixel ad slot is reloaded.

NOTE: use with caution! This will refresh all ads in the same bucket, which could refresh slots that
      are not in viewport.
