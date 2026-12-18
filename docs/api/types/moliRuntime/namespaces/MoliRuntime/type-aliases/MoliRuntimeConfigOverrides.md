# Type Alias: MoliRuntimeConfigOverrides

> > **MoliRuntimeConfigOverrides**: `Pick`\<[`MoliRuntimeConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliRuntime/namespaces/MoliRuntime/interfaces/MoliRuntimeConfig.md), `"adVolume"` \| `"audience"`\> & `object`

## Runtime Config Overrides

Partial overlay accepted by `setConfig()` - see ADR 0011. Fields that map 1:1 onto a
`MoliRuntimeConfig` field of the same name and semantics (`adVolume`, `audience`) are
`Pick`ed so their doc and type live in one place; fields with a different public name or
merge behaviour (`labels`, `targeting`, `adUnitPathVariables`) are declared explicitly
below with their own doc. Grow this by adding keys here as more fields prove they don't
need a dedicated setter.

Per-field merge semantics applied by `setConfig()`:

- `adVolume` - validated, full replace (see `MoliRuntimeConfig.adVolume`)
- `audience` - full replace
- `labels` - append onto the existing `runtimeConfig.labels`
- `targeting` - merged per-key into the existing `runtimeConfig.keyValues`
- `ortb2` - deep merged into the existing `runtimeConfig.ortb2`, arrays concatenated
- `adUnitPathVariables` - full replace

## Type declaration

### adUnitPathVariables?

> `optional` **adUnitPathVariables**: [`AdUnitPathVariables`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/type-aliases/AdUnitPathVariables.md)

Ad unit path variables - full replace, matching `setAdUnitPathVariables()`'s semantics.

### labels?

> `optional` **labels**: `string`[]

Labels to append onto `runtimeConfig.labels`. Additive across multiple `setConfig()`
calls, matching `addLabel()`'s append semantics - never replaces previously set labels.

### ortb2?

> `optional` **ortb2**: [`PrebidFirstPartyData`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/firstpartydata/interfaces/PrebidFirstPartyData.md)

OpenRTB 2.6 first party data for the current page - deep merged into the existing
`runtimeConfig.ortb2`. Objects are merged recursively, arrays are concatenated and
scalars are overwritten by the later call. Additive across multiple `setConfig()` calls:
a branch not mentioned in this object is left untouched.

Merged on top of the static `MoliConfig.targeting.ortb2` by `getPageTargeting()`, where
this runtime half wins on scalars.

#### Example

```ts
moli.setConfig({
  ortb2: {
    site: {
      content: { title: 'How do I bake bread?', producer: { name: 'baker42' } }
    }
  }
});
```

#### See

googleAdManager.Targeting.ortb2

### targeting?

> `optional` **targeting**: [`KeyValueMap`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/googleAdManager/interfaces/KeyValueMap.md)

Key-values to merge into `runtimeConfig.keyValues`, one key at a time. Same per-key
overwrite semantics as `setTargeting()`, but for several keys at once - existing keys
not present in this object are left untouched. Named `targeting` (not `keyValues`) to
match the public `MoliConfig.targeting.keyValues` naming.
