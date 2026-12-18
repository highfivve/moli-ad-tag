# Type Alias: AnalyticsAdapter

> > **AnalyticsAdapter**: [`ConfigurableAnalyticsAdapter`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/analytics/type-aliases/ConfigurableAnalyticsAdapter.md) \| [`IIntentIqAnalyticsAdapter`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/analytics/interfaces/IIntentIqAnalyticsAdapter.md)

Everything `pbjs.enableAnalytics` accepts. This is a superset of
`ConfigurableAnalyticsAdapter`: `iiqAnalytics` is owned by the `intentiq` module, which
enables it itself with the same config object it gives the `intentIqId` userId submodule, so
it must not be authored in `MoliConfig`.
