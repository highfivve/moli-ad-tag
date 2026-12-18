# Interface: PrebidFirstPartyDataModuleConfig

> - [`IModuleConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/interfaces/IModuleConfig.md)

## Extends

## Properties

### enabled

> `readonly` **enabled**: `boolean`

If set to true the module will be enabled.

#### Inherited from

[`IModuleConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/interfaces/IModuleConfig.md).[`enabled`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/interfaces/IModuleConfig.md#enabled)

***

### gptTargetingMappings?

> `readonly` `optional` **gptTargetingMappings**: [`GptTargetingMapping`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/prebid_first_party_data/type-aliases/GptTargetingMapping.md)

static mapping definitions for relevant OpenRTB 2.5 properties from
gpt targetings.

Use this to extract dynamic values set via `moli.setTargeting()`.

***

### iabDataProviderName?

> `readonly` `optional` **iabDataProviderName**: `string`

Name of the provider that is used in the site.content.data segments as provider name.
Usually, this is the name/domain of the publisher.

https://docs.prebid.org/features/firstPartyData.html#segments-and-taxonomy

***

### labelCondition?

> `readonly` `optional` **labelCondition**: `LabelCondition`

Optional configuration to activate the module only if the specific label conditions are met.

#### Inherited from

[`IModuleConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/interfaces/IModuleConfig.md).[`labelCondition`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/interfaces/IModuleConfig.md#labelcondition)

***

### staticPrebidFirstPartyData?

> `readonly` `optional` **staticPrebidFirstPartyData**: [`PrebidFirstPartyData`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/firstpartydata/interfaces/PrebidFirstPartyData.md)

A static OpenRTB2 config that is merged with the dynamic settings from
the key value targetings
