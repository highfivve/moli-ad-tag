# Type Alias: AuctionObject

> > **AuctionObject**: `object`

## Type declaration

### adUnitCodes

> `readonly` **adUnitCodes**: `string`[]

The ad unit codes that are participating in the auction.

Note that ad unit codes may appear multiple times. This is likely caused by prebid
twin ad unit feature

### adUnits?

> `readonly` `optional` **adUnits**: [`IAdUnit`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IAdUnit.md)[]

### auctionId

> `readonly` **auctionId**: `string`

### auctionStatus?

> `readonly` `optional` **auctionStatus**: `"inProgress"` \| `"completed"`

### bidderRequests?

> `readonly` `optional` **bidderRequests**: [`BidderRequests`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/event/type-aliases/BidderRequests.md)[]

### bidsReceived?

> `readonly` `optional` **bidsReceived**: [`BidResponse`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/type-aliases/BidResponse.md)[]

### bidsRejected?

> `readonly` `optional` **bidsRejected**: [`NoBidObject`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/event/type-aliases/NoBidObject.md)[]

### metrics?

> `readonly` `optional` **metrics**: `any`

different functions to manage metrics

### noBids?

> `readonly` `optional` **noBids**: [`NoBidObject`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/event/type-aliases/NoBidObject.md)[]

### seatNonBids?

> `readonly` `optional` **seatNonBids**: `any`[]

### timeout?

> `readonly` `optional` **timeout**: `number`

### timestamp?

> `readonly` `optional` **timestamp**: `number`

### winningBids

> `readonly` **winningBids**: [`BidResponse`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/type-aliases/BidResponse.md)[]

This is probably always empty, because when the auction ends, the results must be sent
back to the ad server. After that, the winners will be determined.
