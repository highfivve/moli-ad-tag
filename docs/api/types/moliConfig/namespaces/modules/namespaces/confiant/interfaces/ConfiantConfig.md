# Interface: ConfiantConfig

> - [`IModuleConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/interfaces/IModuleConfig.md)

## Extends

## Properties

### assetUrl

> `readonly` **assetUrl**: `string`

Confiant loads a single javascript file that contains all the configuration properties

***

### checkGVLID?

> `readonly` `optional` **checkGVLID**: `boolean`

Confiant has no defined purposes (state 2023-05-08) and some CMPs (Sourcepoint) exclude it from TC String.
This makes it impossible to check if consent is given or not.

If Confiant decides to add a purpose, we can use this flag to immediately turn on the check again.
As a safeguard purpose-1 is mandatory to load confiant.

#### Default

```ts
false
```

***

### enabled

> `readonly` **enabled**: `boolean`

If set to true the module will be enabled.

#### Inherited from

[`IModuleConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/interfaces/IModuleConfig.md).[`enabled`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/interfaces/IModuleConfig.md#enabled)

***

### labelCondition?

> `readonly` `optional` **labelCondition**: `LabelCondition`

Optional configuration to activate the module only if the specific label conditions are met.

#### Inherited from

[`IModuleConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/interfaces/IModuleConfig.md).[`labelCondition`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/interfaces/IModuleConfig.md#labelcondition)
