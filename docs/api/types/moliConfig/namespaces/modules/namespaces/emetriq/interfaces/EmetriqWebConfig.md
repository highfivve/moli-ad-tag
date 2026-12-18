# Interface: EmetriqWebConfig

> - [`IEmetriqModuleConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/emetriq/interfaces/IEmetriqModuleConfig.md)

## Extends

## Properties

### \_enqAdpParam

> `readonly` **\_enqAdpParam**: `EmetriqParams`

Global parameter on window

***

### customMappingDefinition?

> `readonly` `optional` **customMappingDefinition**: [`EmetriqMappingDefinition`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/emetriq/type-aliases/EmetriqMappingDefinition.md)[]

Optional mapping definitions. Map values from the key-value targeting map
to a custom parameter that is sent to emetriq.

#### Inherited from

[`IEmetriqModuleConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/emetriq/interfaces/IEmetriqModuleConfig.md).[`customMappingDefinition`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/emetriq/interfaces/IEmetriqModuleConfig.md#custommappingdefinition)

***

### enabled

> `readonly` **enabled**: `boolean`

If set to true the module will be enabled.

#### Inherited from

[`IEmetriqModuleConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/emetriq/interfaces/IEmetriqModuleConfig.md).[`enabled`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/emetriq/interfaces/IEmetriqModuleConfig.md#enabled)

***

### labelCondition?

> `readonly` `optional` **labelCondition**: `LabelCondition`

Optional configuration to activate the module only if the specific label conditions are met.

#### Inherited from

[`IEmetriqModuleConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/emetriq/interfaces/IEmetriqModuleConfig.md).[`labelCondition`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/emetriq/interfaces/IEmetriqModuleConfig.md#labelcondition)

***

### login?

> `readonly` `optional` **login**: [`EmetriqLoginEventConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/emetriq/interfaces/EmetriqLoginEventConfig.md)

Optional configuration for login events

#### See

https://docs.xdn.emetriq.de/#event-import

#### Inherited from

[`IEmetriqModuleConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/emetriq/interfaces/IEmetriqModuleConfig.md).[`login`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/emetriq/interfaces/IEmetriqModuleConfig.md#login)

***

### os

> `readonly` **os**: `"web"`

specifies that the emetriq js should be loaded

***

### syncDelay?

> `readonly` `optional` **syncDelay**: [`SyncDelay`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/emetriq/type-aliases/SyncDelay.md)

Defines a delay for the user-sync

- `pbjs` (recommended)
   uses the prebid.js `auctionEnd` event to fire the user sync.
- `number`
   delay in `ms` before the script is loaded. Use this if prebid is not
   available

#### Default

```ts
if not set, there is no delay
```

#### Inherited from

[`IEmetriqModuleConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/emetriq/interfaces/IEmetriqModuleConfig.md).[`syncDelay`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/emetriq/interfaces/IEmetriqModuleConfig.md#syncdelay)
