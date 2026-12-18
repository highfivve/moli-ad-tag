# Interface: BidderDisablingConfig

> > `readonly` **enabled**: `boolean`

## Properties

### enabled

enable or disable this feature

***

### excludedPositions?

> `readonly` `optional` **excludedPositions**: `string`[]

Optional list of dom ids for positions that should never be disabled.

***

### minBidRequests

> `readonly` **minBidRequests**: `number`

define a minimum number of bid requests sent by a bidder before it can be deactivated

***

### minRate

> `readonly` **minRate**: `number`

minimum bid rate for a bidder to be disabled

***

### reactivationPeriod

> `readonly` **reactivationPeriod**: `number`

milliseconds until a bidder becomes active again
