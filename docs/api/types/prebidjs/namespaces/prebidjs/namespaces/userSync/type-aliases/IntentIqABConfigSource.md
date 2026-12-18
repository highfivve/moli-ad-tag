# Type Alias: IntentIqABConfigSource

> > **IntentIqABConfigSource**: `"percentage"` \| `"group"` \| `"IIQServer"` \| `"disabled"`

Controls how the IntentIQ A/B test group is assigned.

- `'percentage'`  — random assignment based on `abPercentage`
- `'group'`       — fixed group supplied via the `group` param
- `'IIQServer'`   — server-driven assignment (default)
- `'disabled'`    — A/B testing disabled; always use IIQ

## See

https://github.com/prebid/Prebid.js/blob/master/libraries/intentIqUtils/defineABTestingGroupUtils.ts
