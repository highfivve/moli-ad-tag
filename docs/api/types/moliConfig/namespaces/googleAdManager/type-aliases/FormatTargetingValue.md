# Type Alias: FormatTargetingValue

> > **FormatTargetingValue**: \`$\{googletag.enums.OutOfPageFormat\}\` \| *typeof* `CUSTOM_INTERSTITIAL_FORMAT` \| *typeof* `CUSTOM_ANCHOR_BOTTOM_FORMAT` \| *typeof* `CUSTOM_ANCHOR_TOP_FORMAT`

The raw value carried by GAM's `format` (`f`) key-value targeting on a live ad slot -
readable synchronously off any slot via `slot.getTargeting(formatKey)`. Either GPT's own
`OutOfPageFormat` enum-as-string (the slot was defined as a native GAM out-of-page format,
e.g. `defineOutOfPageSlot`), or one of moli's custom sentinel constants (the same Position
instead rendered through moli's own custom/prebid-backed path, e.g. an Anchor Ad on the `c`
channel). See `ads/keyValues.ts` for the constants.
