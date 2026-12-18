# Type Alias: PrebidAdSlotConfigProvider

> > **PrebidAdSlotConfigProvider**: [`PrebidAdSlotConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/headerbidding/interfaces/PrebidAdSlotConfig.md) \| [`PrebidAdSlotConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/headerbidding/interfaces/PrebidAdSlotConfig.md)[]

A `PrebidAdSlotConfig` can either be created

- as a static value
- from a function which takes a `PrebidAdSlotContext`

An ad slot config can either be a single value or an array of values.
Prebid merges those multiple definitions back into one. This allows size
configuration hacks, e.g. for the xaxis prebid integration.
