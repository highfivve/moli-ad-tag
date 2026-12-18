# Interface: UtiqConfig

> The configuration for the utiq module. Contains all utiq configuration properties as well as moli ad tag modules, too.

## Utiq Configuration

## Extends

- [`IModuleConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/interfaces/IModuleConfig.md)

## Properties

### assetUrl?

> `readonly` `optional` **assetUrl**: `string`

Utiq loads a single javascript. It will only load if consent for **all** purposes is given.

***

### delay?

> `readonly` `optional` **delay**: `object`

**Utiq Loading Delay Configuration**

If you wish to delay the loading of the Utiq script, you can use the `delay` configuration option.
There are different ways to delay the loading of the Utiq script, but only one is currently supported:

- `minAdRequests` (supported): This option allows you to specify the minimum number of ad requests that must be made before the Utiq script is loaded.
- `consent` (planned): 'existed'. If set to `existed`, the Utiq script will only be loaded if the user has already given consent for all purposes.
              This would mitigate the risk of overwhelming users with the Utiq pop-up if they have just seen the CMP pop-up.

#### enabled

> `readonly` **enabled**: `boolean`

Delaying the utiq script, must be explicitly enabled.

#### minAdRequests?

> `readonly` `optional` **minAdRequests**: `number`

After which number of ad requests should the Utiq script be loaded.

You can use this to slowly roll out Utiq to your users and to not overwhelm them with the Utiq pop-up.

##### Default

```ts
0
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

***

### options?

> `readonly` `optional` **options**: [`UtiqConfigOptions`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/utiq/interfaces/UtiqConfigOptions.md)

The Utiq loader script can be configured using the Utiq.config object. The configuration object is a JavaScript

#### See

https://docs.utiq.com/docs/configuration-options

***

### userIdConfig?

> `readonly` `optional` **userIdConfig**: [`UtiqUserIdConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/utiq/interfaces/UtiqUserIdConfig.md)

Configuration for integrating UTIQ with other user ID solutions.

***

### vendorId?

> `readonly` `optional` **vendorId**: `string`

Optional TCF vendor ID that must have consent before Utiq is loaded.

Use this when your CMP exposes Utiq activation via vendor consent.
