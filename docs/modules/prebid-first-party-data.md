# prebid-first-party-data

> The main purpose of this module is to provide a consistent API for publishers that don't want to interact with `pbjs`
> directly. This module

# Prebid First Party Data Module

- uses the publisher's static page content (`targeting.ortb2`) as the base of the ortb2 object
- supports a static configuration that is built into the ad tag. Useful for static properties like `site.cat`,
  `site.mobile` or `site.privacypolicy`
- supports a limited mapping definition from key-values available via `moli.setTargeting`. This allows to reuse the
  IAB categories

## Precedence

Three layers are merged, in increasing precedence - a later layer wins on a conflicting scalar,
arrays are concatenated in this order:

1. `targeting.ortb2` - the publisher's static page content
2. `staticPrebidFirstPartyData` - this module's own config, the more specific statement of intent
3. `pbjs.readConfig().ortb2` - whatever prebid already holds

The IAB category mappings from key-values are layered on top and are a separate mechanism,
unaffected by `targeting.ortb2`.

Only the **static** half of ortb2 is forwarded. The runtime half set via
`moli.setConfig({ ortb2 })` does not reach the bidders - whether it should is GD-10519.

## See

 - docs/adr/0016-ortb2-is-the-page-content-channel.md

## Integration

In your `index.ts` import the prebid-fpd-module module and register it.

```javascript
import { createPrebidFirstPartyDataModule } from '@highfivve/module-prebid-first-party-data'

moli.registerModule(createPrebidFirstPartyDataModule());
```

The `gptTargetingMappings` property is optional. For static IAB categories you can also use the
`staticPrebidFirstPartyData` object.

## Prebid.js _First Party Data Enrichment Module_

[The First Party Data Enrichment Module](https://docs.prebid.org/dev-docs/modules/enrichmentFpdModule.html] already
extracts some generic values directly from the side and should always be included alongside this module.
 - https://docs.prebid.org/features/firstPartyData.html
 - https://docs.prebid.org/dev-docs/modules/enrichmentFpdModule.html

## Functions

### createPrebidFirstPartyDataModule()

> **createPrebidFirstPartyDataModule**(): `IModule`

#### Returns

`IModule`
