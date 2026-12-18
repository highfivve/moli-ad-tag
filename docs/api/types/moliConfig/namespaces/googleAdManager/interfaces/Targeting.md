# Interface: Targeting

> > `readonly` `optional` **adManagerExcludes**: `string`[]

## Properties

### adManagerExcludes?

A list of key-value keys that should not be sent to the ad manager.
This setting is not yet configurable via API as this should be static
and defined in the ad tag.

***

### adUnitPathVariables?

> `readonly` `optional` **adUnitPathVariables**: [`AdUnitPathVariables`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/type-aliases/AdUnitPathVariables.md)

ad unit path variables

***

### adVolume?

> `readonly` `optional` **adVolume**: `number`

Publisher/page-level ad density setting, in the range 1-10 (no 0).

Purely a targeting signal — moli does not interpret the value itself. It is emitted
as cumulative `av1..avN` labels for ad ops to build GAM line-item rules against.

If not set, no `av*` labels are emitted and no default is assumed.

***

### geo?

> `readonly` `optional` **geo**: [`GeoConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/googleAdManager/interfaces/GeoConfig.md)

Optional geo configuration. Country and continent are added as labels for targeting, and
the country is sent to partners that ask for it (the `roqad` module's `ctry` parameter).

If not set, both values are detected from the browser timezone. How a partially set
config falls back to detection is up to the consumer: label resolution falls back as a
whole object, the `roqad` module falls back per field.

#### See

docs/adr/0015-roqad-resolves-geo-locally-with-per-field-precedence.md

***

### keyValues

> `readonly` **keyValues**: [`KeyValueMap`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/googleAdManager/interfaces/KeyValueMap.md)

static or supplied key-values

***

### labels?

> `readonly` `optional` **labels**: `string`[]

additional labels. Added in addition to the ones created by the sizeConfig.

***

### ortb2?

> `readonly` `optional` **ortb2**: [`PrebidFirstPartyData`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/firstpartydata/interfaces/PrebidFirstPartyData.md)

Static OpenRTB 2.6 first party data describing the page and its content.

This is moli's channel for page content - the article headline, the author, the content
language. Each field has a standard, named home in the ORTB spec, so partners receive it
labelled instead of as an anonymous key-value. Page content does **not** belong in
`keyValues`: `adManagerExcludes` only gates the Google Ad Manager path, while the adex,
emetriq and roqad modules merge key-values without honouring it.

Publishers supply the per-page values at runtime via `moli.setConfig({ ortb2 })`. The
static half here and the runtime half are deep merged - with arrays concatenated and the
runtime half winning on scalars - and read back through `moli.getPageTargeting().ortb2`.
The runtime half is reset on each single-page-app `requestAds()` call, exactly like
`keyValues`.

#### Example

```typescript
targeting: {
  keyValues: {},
  ortb2: {
    site: {
      cat: ['IAB1'],
      content: { language: 'de' }
    }
  }
}
```

#### See

docs/adr/0016-ortb2-is-the-page-content-channel.md
