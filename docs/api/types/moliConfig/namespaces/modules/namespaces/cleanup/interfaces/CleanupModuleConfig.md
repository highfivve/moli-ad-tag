# Interface: CleanupModuleConfig

> == Cleanup Module ==

Cleans up special formats if enabled (on user navigation and ad reload), especially useful for SPAs.

The configs can either provide CSS selectors of the html elements that are part of the special/out-of-page formats and should be deleted
or JS as a string that will be evaluated by the module in order to remove these elements.

## See

cleanup module

## Extends

- [`IModuleConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/interfaces/IModuleConfig.md)

## Properties

### configs

> `readonly` **configs**: [`CleanupConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/cleanup/interfaces/CleanupConfig.md)[]

A list of configurations.

***

### enabled

> `readonly` **enabled**: `boolean`

Information about whether the cleanup module is enabled or not.

#### Overrides

[`IModuleConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/interfaces/IModuleConfig.md).[`enabled`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/interfaces/IModuleConfig.md#enabled)

***

### labelCondition?

> `readonly` `optional` **labelCondition**: `LabelCondition`

Optional configuration to activate the module only if the specific label conditions are met.

#### Inherited from

[`IModuleConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/interfaces/IModuleConfig.md).[`labelCondition`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/interfaces/IModuleConfig.md#labelcondition)
