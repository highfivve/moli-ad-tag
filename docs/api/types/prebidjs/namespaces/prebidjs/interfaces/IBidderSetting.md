# Interface: IBidderSetting

> https://prebid.org/dev-docs/publisher-api-reference.html#module_pbjs.bidderSettings

## See

## Properties

### adserverTargeting?

> `readonly` `optional` **adserverTargeting**: [`IAdServerTargeting`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IAdServerTargeting.md)[]

Define which key/value pairs are sent to the ad server.

***

### allowAlternateBidderCodes?

> `readonly` `optional` **allowAlternateBidderCodes**: `boolean`

Allow adapters to bid with alternate bidder codes.

#### Default

```ts
false (since prebid 7)
```

***

### allowZeroCpmBids?

> `readonly` `optional` **allowZeroCpmBids**: `boolean`

Would allow bids with a 0 CPM to be accepted by Prebid.js and could be passed to the ad server.

#### Default

```ts
false
```

***

### allowedAlternateBidderCodes?

> `readonly` `optional` **allowedAlternateBidderCodes**: [`BidderCode`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/type-aliases/BidderCode.md)[] \| [`"*"`]

Array of bidder codes for which an adapter can bid.
undefined or ['*'] will allow adapter to bid with any bidder code.

***

### bidCpmAdjustment()?

> `readonly` `optional` **bidCpmAdjustment**: (`bidCpm`, `bid`) => `number`

Some bidders return gross prices instead of the net prices (what the publisher will actually get paid).
For example, a publisher's net price might be 15% below the returned gross price. In this case, the publisher may
want to adjust the bidder's returned price to run a true header bidding auction.
Otherwise, this bidder's gross price will unfairly win over your other demand sources who report the real price.

#### Parameters

• **bidCpm**: `number`

• **bid**: [`IBidResponse`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidResponse.md)

#### Returns

`number`

***

### sendStandardTargeting?

> `readonly` `optional` **sendStandardTargeting**: `boolean`

If adapter-specific targeting is specified, can be used to suppress the standard targeting for that adapter.

#### Default

```ts
true
```

***

### storageAllowed?

> `readonly` `optional` **storageAllowed**: `boolean`

Allow use of cookies and local storage.

#### Default

```ts
false (since prebid 7)
```

***

### suppressEmptyKeys?

> `readonly` `optional` **suppressEmptyKeys**: `boolean`

If custom adserverTargeting functions are specified that may generate empty keys, this can be used to suppress them.

#### Default

```ts
false
```
