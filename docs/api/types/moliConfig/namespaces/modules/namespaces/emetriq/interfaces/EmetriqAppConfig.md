# Interface: EmetriqAppConfig

> - [`IEmetriqModuleConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/emetriq/interfaces/IEmetriqModuleConfig.md)

## Extends

## Properties

### additionalIdentifier?

> `readonly` `optional` **additionalIdentifier**: `EmetriqAdditionalIdentifier`

Configure additional identifiers

#### See

https://doc.emetriq.de/#/profiling/identifiers

***

### advertiserIdKey

> `readonly` **advertiserIdKey**: `string`

Key within the moli config keyValues in which the advertising id can be found.

Used to infer the `device_id` parameter.
> `device_id`: Optional. Mobile identifier (IDFA or ADID). In lower case.
> This field can be omitted if it is not possible to obtain the identifier.

***

### appId

> `readonly` **appId**: `string`

App id of app store

#### Example

```ts
`de.emetriq.exampleApp`
```

***

### customKeywords?

> `readonly` `optional` **customKeywords**: `Omit`\<`EmetriqParams`, `"sid"`\>

Additional parameters (i.e. hardfacts), which could be provided from a partner. (i.e. `gender=frau&age=25`)

#### See

https://doc.emetriq.de/#/inapp/integration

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

### keywordsKey?

> `readonly` `optional` **keywordsKey**: `string`

Optional key within the merged targeting key-values
(`{ ...config.targeting.keyValues, ...runtime keyValues }`) whose value is sent as the
`keywords` parameter. Omitted from the tracking pixel when the key is unset or absent.

The `link` parameter is no longer configurable — the app pixel always uses the current
page URL (`window.location.href`).

#### See

the moli-ad-tag ADR `0008-emetriq-app-path-runtime-sourced-values`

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

> `readonly` **os**: `"android"` \| `"ios"`

inApp configuration
Required parameter for app tracking

***

### sid

> `readonly` **sid**: `number`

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
