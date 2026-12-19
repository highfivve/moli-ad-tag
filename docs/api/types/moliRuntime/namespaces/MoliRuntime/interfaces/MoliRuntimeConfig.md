# Interface: MoliRuntimeConfig

> This configuration contains the additional runtime configuration added through the various moli APIs, such as

## Moli Runtime Configuration

- `addLabel`
- `setTargeting`
- `setConfig`
- `addInitStep`
- `addConfigureStep`
- `addPrepareRequestAdsStep`

## Properties

### adPipelineConfig

> `readonly` **adPipelineConfig**: [`AdPipelineConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliRuntime/namespaces/MoliRuntime/interfaces/AdPipelineConfig.md)

contains additional ad pipeline steps added through the `moli.add*Step` methods.

***

### adUnitPathVariables

> **adUnitPathVariables**: [`AdUnitPathVariables`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/type-aliases/AdUnitPathVariables.md)

An object of ad unit path variables. It's mutable because it can only be set as a whole via `setAdUnitPathVariables`.
There's no real use case for changing individual variables as all ad unit path variables must be known before
`requestAds` is called.

***

### adVolume?

> `optional` **adVolume**: `number`

Runtime override for `Targeting.adVolume` (1-10, no 0), set via `setConfig({ adVolume })`.
When set, it takes precedence over `Targeting.adVolume` from the static config. Invalid
values (`NaN`, out of range) are logged as a warning and ignored - the previous value, if
any, is kept. See ADR 0011.

***

### audience?

> `optional` **audience**: [`AudienceTargeting`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliRuntime/namespaces/MoliRuntime/interfaces/AudienceTargeting.md)

Publishers may set additional audience targeting during runtime, which can be used for

- ORTB2 enrichments, e.g. age, gender or yob
- UserID module configuration, e.g. for hashed emails (HEM)
- DMP module configuration, e.g. for age, gender or custom segments

***

### environment?

> `optional` **environment**: [`Environment`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/type-aliases/Environment.md)

Configure the environment the ad tag should use.

The default environment is `production` as we have a very conservative way of deploying
applications.

default: 'production'

#### See

[[Environment]]

***

### hooks

> `readonly` **hooks**: [`IHooks`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliRuntime/namespaces/MoliRuntime/namespaces/state/interfaces/IHooks.md)

Add hooks on specific state changes.

***

### keyValues

> `readonly` **keyValues**: [`KeyValueMap`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/googleAdManager/interfaces/KeyValueMap.md)

Additional key-values. Insert with

#### Example

```ts
window.moli.que.push(function(moli) => {
  moli.setTargeting(key, value);
});
```

***

### labels

> `readonly` **labels**: `string`[]

Additional labels. Insert with

#### Example

```ts
window.moli.que.push(function(moli) => {
  moli.addLabel('foo');
});
```

***

### logger?

> `optional` **logger**: [`MoliLogger`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliRuntime/namespaces/MoliRuntime/interfaces/MoliLogger.md)

Custom logger

***

### ortb2

> `readonly` **ortb2**: [`PrebidFirstPartyData`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/firstpartydata/interfaces/PrebidFirstPartyData.md)

Additional OpenRTB 2.6 first party data for the current page, set via
`setConfig({ ortb2 })`. Deep merged on top of the static `Targeting.ortb2` by
`getPageTargeting()`.

Only valid for the current page - reset on each single-page-app `requestAds()` call,
like `keyValues`.

#### Example

```ts
window.moli.que.push(function(moli) => {
  moli.setConfig({ ortb2: { site: { content: { title: document.title } } } });
});
```

***

### refreshBuckets

> `readonly` **refreshBuckets**: [`IRefreshBucket`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliRuntime/namespaces/MoliRuntime/type-aliases/IRefreshBucket.md)[]

***

### refreshInfiniteSlots

> `readonly` **refreshInfiniteSlots**: [`IRefreshInfiniteSlot`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliRuntime/namespaces/MoliRuntime/type-aliases/IRefreshInfiniteSlot.md)[]

A list of infinite ad slots that should be refreshed

***

### refreshSlots

> `readonly` **refreshSlots**: [`IRefreshSlot`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliRuntime/namespaces/MoliRuntime/type-aliases/IRefreshSlot.md)[]

The queued `refreshAdSlot` calls, one entry per domId. If the same domId is queued twice,
the last call wins entirely.
