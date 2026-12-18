# Interface: RoqadModuleConfig

> The country is sent as `ctry`: `targeting.geo.country` if set, otherwise the country
> detected from the browser timezone. It is only sent as an uppercase ISO 3166-1 alpha-2
> code; any other value is omitted so that ROQAD derives the country from the request IP.

## ROQAD Cookie Sync module configuration

## Example

```json
{
  "enabled": true,
  "zdid": "1234",
  "publisherName": "example-publisher",
  "syncMethod": "pixel",
  "partnerDom": "path",
  "mappingDefinitions": [
    { "roqadValueType": "string", "key": "channel", "parameter": "category" }
  ]
}
```

## Extends

- [`IModuleConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/interfaces/IModuleConfig.md)

## Properties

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

### mappingDefinitions

> `readonly` **mappingDefinitions**: readonly [`RoqadStringParameterMapping`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/roqad/interfaces/RoqadStringParameterMapping.md)[]

Mappings from key-values to additional ROQAD URL parameters.

***

### partnerDom?

> `readonly` `optional` **partnerDom**: [`RoqadPartnerDom`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/roqad/type-aliases/RoqadPartnerDom.md)

Which parts of the page URL are sent as `partner_dom` parameter. Any value other than
`href` is treated as `path`, so a typo never leaks the query string.

#### Default

```ts
'path'
```

#### See

RoqadPartnerDom

***

### publisherName

> `readonly` **publisherName**: `string`

The publisher name as agreed with ROQAD. Sent as `publisher_name` parameter.

Must not be blank, like `zdid`.

***

### syncMethod?

> `readonly` `optional` **syncMethod**: [`RoqadSyncMethod`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/roqad/type-aliases/RoqadSyncMethod.md)

How the ROQAD Cookie Sync is performed. Use `pixel` for single page applications.

#### Default

```ts
'mapper'
```

#### See

RoqadSyncMethod

***

### zdid

> `readonly` **zdid**: `string`

The ROQAD / zeotap data source id. Sent as `zdid` parameter.

Must not be blank. A blank value is a configuration error: the module is not activated
and logs an error instead of firing a sync ROQAD cannot attribute.
