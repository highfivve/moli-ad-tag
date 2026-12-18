# Interface: ZeotapModuleConfig

> - [`IModuleConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/interfaces/IModuleConfig.md)

## Extends

## Properties

### assetUrl

> `readonly` **assetUrl**: `string`

Points to the Zeotap script, containing only env, eventType and zdid parameters. The other parameters (country
code, idp, hashed email address, and custom parameters) are added through configuration parameters.

#### Example

```ts
//spl.zeotap.com/mapper.js?env=mWeb&eventType=pageview&zdid=1337
```

***

### countryCode?

> `readonly` `optional` **countryCode**: `string`

Optional Alpha-ISO3 country code, e.g. "DEU". If empty, Zeotap will guess the country from the requests's IP
address.

***

### dataKeyValues

> `readonly` **dataKeyValues**: [`DataKeyValue`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/zeotap/type-aliases/DataKeyValue.md)[]

Specifies which keys to extract from moli's targeting (key/value pairs) and which key then to use to transfer the
extracted data in the Zeotap request URL.

***

### enabled

> `readonly` **enabled**: `boolean`

If set to true the module will be enabled.

#### Inherited from

[`IModuleConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/interfaces/IModuleConfig.md).[`enabled`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/interfaces/IModuleConfig.md#enabled)

***

### exclusionKeyValues

> `readonly` **exclusionKeyValues**: [`ExclusionKeyValue`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/zeotap/type-aliases/ExclusionKeyValue.md)[]

Specifies which key/value pairs should prevent the Zeotap script from being loaded, e.g. to prevent data collection
in pages with sensitive topics such as medical/health content.

***

### hashedEmailAddress?

> `readonly` `optional` **hashedEmailAddress**: `string`

sha-256 hash of the user's email address. If you pass an email address here, the idplus module will be activated.

***

### labelCondition?

> `readonly` `optional` **labelCondition**: `LabelCondition`

Optional configuration to activate the module only if the specific label conditions are met.

#### Inherited from

[`IModuleConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/interfaces/IModuleConfig.md).[`labelCondition`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/interfaces/IModuleConfig.md#labelcondition)

***

### mode

> `readonly` **mode**: `"spa"` \| `"default"`

The mode defines if the Zeotap script can be loaded repeatedly with updated parameters (in spa/single page
application mode) or just once (for sever side rendered pages, mode = default).
