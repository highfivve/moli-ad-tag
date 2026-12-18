# Interface: GeoEdgeModuleConfig

> - [`IModuleConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/interfaces/IModuleConfig.md)

## Extends

## Properties

### cfg?

> `readonly` `optional` **cfg**: [`GeoEdgeConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/geoedge/interfaces/GeoEdgeConfig.md)

Optional configuration for GeoEdge.

***

### checkGVLID?

> `readonly` `optional` **checkGVLID**: `boolean`

GeoEdge has no defined purposes (state 2025-09-24) and some CMPs (Sourcepoint, Consentmanager) exclude it from TC String.
This makes it impossible to check if consent is given or not.

If GeoEdge decides to add a purpose, we can use this flag to immediately turn on the check again.
As a safeguard purpose-1 is mandatory to load geoedge.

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

### key

> `readonly` **key**: `string`

Your GeoEdge publisher key

***

### labelCondition?

> `readonly` `optional` **labelCondition**: `LabelCondition`

Optional configuration to activate the module only if the specific label conditions are met.

#### Inherited from

[`IModuleConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/interfaces/IModuleConfig.md).[`labelCondition`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/interfaces/IModuleConfig.md#labelcondition)
