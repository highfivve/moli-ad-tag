# ad-reload

> Moli's own Ad Reload solution to optimize long lived user sessions by reloading
> specific ad slots.

## Integration

In your `index.ts`, import AdReload and register the module.

```js
import { createAdReload } from '@highfivve/module-moli-ad-reload';

moli.registerModule(createAdReload());
```

## Interfaces

### IAdReloadModule

#### Extends

- `IModule`

#### Properties

##### adVisibilityService

> `readonly` **adVisibilityService**: `undefined` \| `AdVisibilityService`

##### configKey

> `readonly` **configKey**: keyof `ModulesConfig`

The key under which this module's configuration is stored in modules.ModulesConfig.

Kept separate from [name](https://highfivve.github.io/moli-ad-tag/docs/modules/ad-reload.md#name) so the display name can be free-form while the config lookup
stays type-safe. Typing this as `keyof modules.ModulesConfig` turns a mismatched key into a
compile error instead of a silent runtime miss.

###### Inherited from

`IModule.configKey`

##### description

> `readonly` **description**: `string`

###### Inherited from

`IModule.description`

##### moduleType

> `readonly` **moduleType**: `string`

###### Inherited from

`IModule.moduleType`

##### name

> `readonly` **name**: `string`

Free-form, human-readable display name used only in log/debug output.

This is NOT used to look up the module's configuration - see [configKey](https://highfivve.github.io/moli-ad-tag/docs/modules/ad-reload.md#configkey).

###### Inherited from

`IModule.name`

#### Methods

##### config\_\_()

> **config\_\_**(): `null` \| `Object`

If the module has some sort of configuration this can be fetched with this method

###### Returns

`null` \| `Object`

###### Inherited from

`IModule.config__`

##### configureSteps\_\_()

> **configureSteps\_\_**(): `ConfigureStep`[]

Returns a list of steps that should be executed in the ad pipeline.

###### Returns

`ConfigureStep`[]

###### Inherited from

`IModule.configureSteps__`

##### configure\_\_()

> **configure\_\_**(`moduleConfig`?): `void`

Initialize the module with the given module configuration.
Depending on the configuration the module may become active or inactive.

###### Parameters

• **moduleConfig?**: `ModulesConfig`

###### Returns

`void`

###### Inherited from

`IModule.configure__`

##### initSteps\_\_()

> **initSteps\_\_**(): `InitStep`[]

Returns a list of steps that should be executed in the ad pipeline.

###### Returns

`InitStep`[]

###### Inherited from

`IModule.initSteps__`

##### initialize()

> **initialize**(`context`, `config`, `slotsToMonitor`, `reloadAdSlotCallback`): `void`

###### Parameters

• **context**: `AdPipelineContext`

• **config**: `AdReloadModuleConfig`

• **slotsToMonitor**: [`MonitoredSlot`](https://highfivve.github.io/moli-ad-tag/docs/modules/ad-reload.md#monitoredslot)[]

• **reloadAdSlotCallback**

###### Returns

`void`

##### isInitialized()

> **isInitialized**(): `boolean`

###### Returns

`boolean`

##### prebidBidsBackHandler\_\_()?

> `optional` **prebidBidsBackHandler\_\_**(): `PrebidBidsBackHandler`[]

This method is called in the bidsBackHandler of prebid.

A module may provide those callbacks if it needs to alter the requests send to the ad server.
The `auctionEnd` event cannot be used for this, as there's no guarantee the event handler
will run before the `requestAds` step.

Note: Amazon TAM (A9) also has a callback that could be used for similar things. Unfortunately
      does the callback not provide the necessary information to implement any meaningful
      business logic. Especially the `cpm` parameter and `bidder`

The callback receives additional information coming from the ad pipeline run.

Note: These callbacks should not perform any initialization code or only be created once
      as this array will be accessed on every pbjs.requestBids() callback.

## Use cases

The `generic-skin` module provides prebid bids back handlers to block certain ad units from
being requested.

###### Returns

`PrebidBidsBackHandler`[]

###### See

 - https://docs.prebid.org/dev-docs/publisher-api-reference/requestBids.html
 - https://ams.amazon.com/webpublisher/uam/docs/web-integration-documentation/integration-guide/javascript-guide/api-reference.html#apstagfetchbids

###### Inherited from

`IModule.prebidBidsBackHandler__`

##### prepareRequestAdsSteps\_\_()

> **prepareRequestAdsSteps\_\_**(): `PrepareRequestAdsStep`[]

Returns a list of steps that should be executed in the ad pipeline.

###### Returns

`PrepareRequestAdsStep`[]

###### Inherited from

`IModule.prepareRequestAdsSteps__`

##### requestBidsSteps\_\_()?

> `optional` **requestBidsSteps\_\_**(): `RequestBidsStep`[]

Returns a list of steps that should be executed in the ad pipeline.

This step is optional, as should have been all steps to reduce implementation complexity of
modules.

Note: prebid and amazon tam (a9) maybe implemented as modules in the future as they add those
      steps to the ad pipeline.

###### Returns

`RequestBidsStep`[]

###### Inherited from

`IModule.requestBidsSteps__`

***

### MonitoredSlot

Identifies a monitored slot for the `slotRenderEnded` listener. `domId` matches in-page and
`'out-of-page'`-format slots directly via `getSlotElementId()`. `adUnitPath` is required as a
fallback because `defineOutOfPageSlot` (anchor/interstitial on the `gam` channel) never passes
moli's configured `domId` to GPT - GPT assigns its own auto-generated element id instead (see
docs/adr/0007-out-of-page-slot-identification.md).

#### Properties

##### adUnitPath

> `readonly` **adUnitPath**: `string`

##### domId

> `readonly` **domId**: `string`

## Functions

### createAdReload()

> **createAdReload**(): [`IAdReloadModule`](https://highfivve.github.io/moli-ad-tag/docs/modules/ad-reload.md#iadreloadmodule)

This module can be used to refresh ads based on user activity after a certain amount of time that the ad was visible.

#### Returns

[`IAdReloadModule`](https://highfivve.github.io/moli-ad-tag/docs/modules/ad-reload.md#iadreloadmodule)
