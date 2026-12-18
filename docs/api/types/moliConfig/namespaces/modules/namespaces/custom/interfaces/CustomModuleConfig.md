# Interface: CustomModuleConfig

> This module configuration allows the execute arbitrary javascript code.
> Late this may be extended to add arbitrary styles.

## Custom Module Configuration

## Extends

- [`IModuleConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/interfaces/IModuleConfig.md)

## Properties

### enabled

> `readonly` **enabled**: `boolean`

If set to true the module will be enabled.

#### Inherited from

[`IModuleConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/interfaces/IModuleConfig.md).[`enabled`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/interfaces/IModuleConfig.md#enabled)

***

### inlineJs?

> `readonly` `optional` **inlineJs**: `object`

Inline JavaScript code that will be executed once per requestAds.

#### code

> `readonly` **code**: `string`

The JavaScript code to be executed.

***

### labelCondition?

> `readonly` `optional` **labelCondition**: `LabelCondition`

Optional configuration to activate the module only if the specific label conditions are met.

#### Inherited from

[`IModuleConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/interfaces/IModuleConfig.md).[`labelCondition`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/interfaces/IModuleConfig.md#labelcondition)

***

### scripts?

> `readonly` `optional` **scripts**: [`CustomScriptConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/custom/interfaces/CustomScriptConfig.md)[]

List of external scripts to be loaded.
