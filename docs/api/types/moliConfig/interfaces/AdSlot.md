# Interface: AdSlot

> > `readonly` `optional` **a9**: [`A9AdSlotConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/headerbidding/interfaces/A9AdSlotConfig.md)

## Properties

### a9?

optional a9 configuration if this ad slot can also be used by a9

***

### adUnitPath

> `readonly` **adUnitPath**: `string`

dfp adUnit path for this slot

***

### behaviour

> `readonly` **behaviour**: [`SlotLoading`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/behaviour/type-aliases/SlotLoading.md)

configure how and when the slot should be loaded

***

### domId

> `readonly` **domId**: `string`

id for the ad slot element

***

### gpt?

> `readonly` `optional` **gpt**: `GptSlotSettingsConfig` & [`GptAdSlotConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/gpt/interfaces/GptAdSlotConfig.md)

Supplementary gpt configuration.
Gpt is always configured, regardless of the existence of this configuration.

***

### labelAll?

> `readonly` `optional` **labelAll**: `string`[]

***

### labelAny?

> `readonly` `optional` **labelAny**: `string`[]

Conditionally select the ad unit based on labels.
Labels are supplied by the sizeConfig object in the top level moli configuration.

The API and behaviour matches the prebid API.
- [Configure-Responsive-Ads](https://prebid.org/dev-docs/publisher-api-reference.html#setConfig-Configure-Responsive-Ads)
- [Conditional Ad Units](https://prebid.org/dev-docs/conditional-ad-units.html)
- [Size Mapping](https://prebid.org/dev-docs/examples/size-mapping.html)

***

### position

> `readonly` **position**: [`Position`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/gpt/type-aliases/Position.md)

the position of the ad slot

***

### prebid?

> `readonly` `optional` **prebid**: [`PrebidAdSlotConfigProvider`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/headerbidding/type-aliases/PrebidAdSlotConfigProvider.md)

an optional prebid configuration if this ad slot can also be used by prebid SSPs

***

### sizeConfig

> `readonly` **sizeConfig**: [`SizeConfigEntry`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/sizeConfigs/interfaces/SizeConfigEntry.md)\<`string`\>[]

Size configuration to support "responsive" ads.

The implementation matches the prebid.js specification for responsive ads.
However, this information is not passed to prebid. The ad tag already takes
care of filtering sizes.

#### See

[prebid configure responsive ads](https://docs.prebid.org/dev-docs/publisher-api-reference/setConfig.html#setConfig-Configure-Responsive-Ads)

***

### sizes

> `readonly` **sizes**: [`SlotSize`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/googleAdManager/type-aliases/SlotSize.md)[]

the sizes for this ad slot
