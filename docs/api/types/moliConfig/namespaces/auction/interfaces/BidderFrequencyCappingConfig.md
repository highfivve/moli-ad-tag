# Interface: BidderFrequencyCappingConfig

> > `readonly` `optional` **bidders**: `string`[]

## Properties

### bidders?

bidders that should be frequency capped.

If not set or empty, all bidders that are configured for this ad slot will be frequency capped.

***

### conditions

> `readonly` **conditions**: [`BidderFrequencyConfigConditions`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/auction/interfaces/BidderFrequencyConfigConditions.md)

The conditions that need to be met before the bidder can request ads again.

***

### domId

> `readonly` **domId**: `string`

domId of the slot that should receive the capping
