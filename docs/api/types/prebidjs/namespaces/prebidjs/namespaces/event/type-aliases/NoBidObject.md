# Type Alias: NoBidObject

> > **NoBidObject**: `object`

## Type declaration

### adId

> `readonly` **adId**: `string`

unique identifier by prebid for a creative returned in an auction

### adUnitCode

> `readonly` **adUnitCode**: `string`

The DOM ID of the ad unit

### adUnitId?

> `readonly` `optional` **adUnitId**: `string`

### auctionId

> `readonly` **auctionId**: `string`

### bidId?

> `readonly` `optional` **bidId**: `string`

### bidRequestsCount?

> `readonly` `optional` **bidRequestsCount**: `number`

the current count of the bid requests on the page
(each request increases the count)

### bidder

> `readonly` **bidder**: `string`

### bidderCode

> `readonly` **bidderCode**: `string`

### bidderRequestId?

> `readonly` `optional` **bidderRequestId**: `string`

### bidderRequestsCount?

> `readonly` `optional` **bidderRequestsCount**: `number`

the current count of the bidder requests on the page
(each request to the bidder increases the count)

### bidderWinsCount?

> `readonly` `optional` **bidderWinsCount**: `number`

the current count of auctions the bidder won

### floorData?

> `readonly` `optional` **floorData**: [`IFloorConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/floors/interfaces/IFloorConfig.md)

### mediaTypes?

> `readonly` `optional` **mediaTypes**: [`IMediaTypes`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IMediaTypes.md)

### metrics?

> `readonly` `optional` **metrics**: `any`

different functions to manage metrics

### ortb2?

> `readonly` `optional` **ortb2**: [`PrebidFirstPartyData`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/firstpartydata/interfaces/PrebidFirstPartyData.md)

### ortb2Imp?

> `readonly` `optional` **ortb2Imp**: [`IOrtb2Imp`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IOrtb2Imp.md)

### params?

> `readonly` `optional` **params**: `any`

provider specific params

### schain?

> `readonly` `optional` **schain**: `SupplyChainObject.ISupplyChainObject`

### sizes?

> `readonly` `optional` **sizes**: [`number`, `number`][]

### src?

> `readonly` `optional` **src**: `"client"` \| `"s2s"`

### timeout?

> `readonly` `optional` **timeout**: `number`

### transactionId?

> `readonly` `optional` **transactionId**: `string`

### userId?

> `readonly` `optional` **userId**: [`UserIds`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/userSync/type-aliases/UserIds.md)

### userIdsAsEids?

> `readonly` `optional` **userIdsAsEids**: `any`
