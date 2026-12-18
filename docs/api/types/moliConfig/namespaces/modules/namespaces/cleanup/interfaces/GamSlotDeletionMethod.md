# Interface: GamSlotDeletionMethod

> Destroys the googletag slot matching `CleanupConfig.domId` via `googletag.destroySlots()`.
> Used for GAM-only out-of-page formats (e.g. anchor ads) where there is no prebid bidder
> involved, so there is nothing for `CSSDeletionMethod`/`JSDeletionMethod` to clean up in the
> DOM - the stale GAM slot itself is the thing that must go before it's redefined.

Out-of-page slots (anchor/interstitial) never get GPT's own element id set to `domId`, so
the lookup also matches by `adUnitPath` as a fallback (see `ads/modules/cleanup/index.ts`).

## Properties

### adUnitPath

> `readonly` **adUnitPath**: `string`

The slot's ad unit path, may contain the same placeholders as elsewhere (`{device}`,
`{channel}`) - resolved via `resolveAdUnitPath` before the lookup runs.

***

### destroySlot

> `readonly` **destroySlot**: `true`
