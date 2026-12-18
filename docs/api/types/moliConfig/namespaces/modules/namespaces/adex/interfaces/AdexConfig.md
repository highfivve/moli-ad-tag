# Interface: AdexConfig

> - [`IModuleConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/interfaces/IModuleConfig.md)

## Extends

## Properties

### adexCustomerId

> `readonly` **adexCustomerId**: `string`

Provided by your ADEX account manager.

***

### adexTagId

> `readonly` **adexTagId**: `string`

Provided by your ADEX account manager.

***

### appConfig?

> `readonly` `optional` **appConfig**: [`AdexAppConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/adex/interfaces/AdexAppConfig.md)

If there's an app version of the site, add the appConfig in order to make sure mobile data is sent to the Adex

***

### appName

> `readonly` **appName**: `string`

Name of the app (publisher code).

***

### enabled

> `readonly` **enabled**: `boolean`

If set to true the module will be enabled.

#### Inherited from

[`IModuleConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/interfaces/IModuleConfig.md).[`enabled`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/interfaces/IModuleConfig.md#enabled)

***

### enabledPartners?

> `readonly` `optional` **enabledPartners**: `"utiq"`[]

A list of partners where cookie matching calls should be performed.

#### See

https://api.theadex.com/collector/v1/docs/index.html#/Web%20Collection/get_d__customer___tag__i_2_gif

***

### labelCondition?

> `readonly` `optional` **labelCondition**: `LabelCondition`

Optional configuration to activate the module only if the specific label conditions are met.

#### Inherited from

[`IModuleConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/interfaces/IModuleConfig.md).[`labelCondition`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/interfaces/IModuleConfig.md#labelcondition)

***

### mappingDefinitions

> `readonly` **mappingDefinitions**: [`MappingDefinition`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/adex/type-aliases/MappingDefinition.md)[]

extraction and conversion rules to produce Adex compatible data from key/value targeting.

***

### spaMode

> `readonly` **spaMode**: `boolean`

For single page apps, enable spaMode. Tracking is then executed once per configuration cycle.
In regular mode, tracking is only executed once.
