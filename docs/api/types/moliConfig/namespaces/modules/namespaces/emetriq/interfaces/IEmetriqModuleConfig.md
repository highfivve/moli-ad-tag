# Interface: IEmetriqModuleConfig

> - [`IModuleConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/interfaces/IModuleConfig.md)

## Extends

## Extended by

- [`EmetriqAppConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/emetriq/interfaces/EmetriqAppConfig.md)
- [`EmetriqWebConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/emetriq/interfaces/EmetriqWebConfig.md)

## Properties

### customMappingDefinition?

> `readonly` `optional` **customMappingDefinition**: [`EmetriqMappingDefinition`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/emetriq/type-aliases/EmetriqMappingDefinition.md)[]

Optional mapping definitions. Map values from the key-value targeting map
to a custom parameter that is sent to emetriq.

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

### login?

> `readonly` `optional` **login**: [`EmetriqLoginEventConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/emetriq/interfaces/EmetriqLoginEventConfig.md)

Optional configuration for login events

#### See

https://docs.xdn.emetriq.de/#event-import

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
