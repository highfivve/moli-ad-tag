# Interface: FrequencyCappingConfig

> > `readonly` `optional` **bidders**: [`BidderFrequencyCappingConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/auction/interfaces/BidderFrequencyCappingConfig.md)[]

## Properties

### bidders?

capping configuration for bidders and positions

***

### ~~configs?~~

> `readonly` `optional` **configs**: [`BidderFrequencyConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/auction/interfaces/BidderFrequencyConfig.md)[]

capping configuration for bidders and positions.

#### Deprecated

in favor of `bidders` and `positions`

***

### enabled

> `readonly` **enabled**: `boolean`

enable or disable this feature

***

### persistent?

> `readonly` `optional` **persistent**: `boolean`

If frequency capping state should be persisted into session storage.

This is necessary for SSR pages, but should be disabled for SPA pages as no real page reload
is happening there.

#### Default

```ts
false
```

***

### positions?

> `readonly` `optional` **positions**: [`PositionFrequencyConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/auction/interfaces/PositionFrequencyConfig.md)[]

capping configuration for positions only.

This mirrors general ad manager frequency capping and is useful for positions that have a
high impact on the user experience and thus should be reduced in frequency.
