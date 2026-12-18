# adex

> The Adex is a Data Management Platform (DMP). Their script supports regular and SPA web
> integrations.

# [The Adex](https://theadex.com/)

## Integration

In your `index.ts` import the Adex module and register the module.

```js
import { createAdexModule } from '@highfivve/module-the-adex-dmp';
moli.registerModule(createAdexModule());
```

## Resources

- [The Adex DMP Dashboard](https://www.adex.is/login)

## Interfaces

### IAdexModule

#### Extends

- `IModule`

#### Properties

##### configKey

> `readonly` **configKey**: keyof `ModulesConfig`

The key under which this module's configuration is stored in modules.ModulesConfig.

Kept separate from [name](https://highfivve.github.io/moli-ad-tag/docs/modules/adex.md#name) so the display name can be free-form while the config lookup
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

##### hasRequiredConsent()

> **hasRequiredConsent**(`tcData`): `boolean`

###### Parameters

• **tcData**: `TCData`

###### Returns

`boolean`

##### initSteps\_\_()

> **initSteps\_\_**(): `InitStep`[]

Returns a list of steps that should be executed in the ad pipeline.

###### Returns

`InitStep`[]

###### Inherited from

`IModule.initSteps__`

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

##### track()

> **track**(`context`, `adexConfig`): `Promise`\<`void`\>

###### Parameters

• **context**: `AdPipelineContext`

• **adexConfig**: `AdexConfig`

###### Returns

`Promise`\<`void`\>

***

### ITheAdexWindow

#### Extends

- `Window`

#### Properties

##### InlineAI?

> `optional` **InlineAI**: `object`

###### cmd

> **cmd**: `InlineAiCommand`[]

###### Inherited from

`Window.InlineAI`

##### \_adexc

> **\_adexc**: [`AdexCommand`](https://highfivve.github.io/moli-ad-tag/docs/modules/adex.md#adexcommand)[]

The Adex command queue.

Takes an array of plugin configurations that configure the TheAdex
tracking pixel.

##### apstag

> **apstag**: `IApsTag`

global apstag object

###### Inherited from

`Window.apstag`

##### grumi

> **grumi**: `object`

###### cfg?

> `optional` **cfg**: `GeoEdgeConfig`

###### key

> **key**: `string`

###### Inherited from

`Window.grumi`

## Type Aliases

### AdexCommand

> **AdexCommand**: `IUserTrackPluginKeyValueCommand` \| `ICookieMatchingPluginCommand`

## Functions

### createAdexModule()

> **createAdexModule**(): [`IAdexModule`](https://highfivve.github.io/moli-ad-tag/docs/modules/adex.md#iadexmodule)

Module to collect, convert and send key/value targeting data to The Adex DMP.

#### Returns

[`IAdexModule`](https://highfivve.github.io/moli-ad-tag/docs/modules/adex.md#iadexmodule)
