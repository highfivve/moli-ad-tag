# Interface: IAuctionOptionsConfig

> The `auctionOptions` object controls aspects related to auctions.

## Auction options

## See

https://docs.prebid.org/dev-docs/publisher-api-reference/setConfig.html#auction-options

## Properties

### secondaryBidders?

> `readonly` `optional` **secondaryBidders**: [`BidderCode`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/type-aliases/BidderCode.md)[]

Specifies bidders that the Prebid auction will no longer wait for before determining the auction has completed.
This may be helpful if you find there are a number of low performing and/or high timeout bidders in your page’s rotation.

***

### suppressStaleRender?

> `readonly` `optional` **suppressStaleRender**: `boolean`

When true, prevents banner bids from being rendered more than once.
It should only be enabled after auto-refreshing is implemented correctly.

#### Default

`false`
