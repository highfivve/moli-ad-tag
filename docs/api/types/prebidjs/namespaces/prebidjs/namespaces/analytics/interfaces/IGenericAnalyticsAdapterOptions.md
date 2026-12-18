# Interface: IGenericAnalyticsAdapterOptions

> https://docs.prebid.org/dev-docs/modules/genericAnalyticsAdapter.html

## See

## Properties

### batchDelay?

> `optional` **batchDelay**: `number`

Time (in milliseconds) to wait before calling handler or url with an incomplete batch (when
 fewer than batchSize events have been collected).
Defaults to 100

***

### batchSize?

> `optional` **batchSize**: `number`

Optional. Number of events to batch before sending to the url.
Default is 1 (no batching)

***

### events

> **events**: `object`

Map from event name to a custom format function.
Only events in this map will be collected, using the data returned by their corresponding function

#### adRenderFailed()?

> `optional` **adRenderFailed**: (`eventData`) => `any`

##### Parameters

• **eventData**: [`RenderFailure`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/event/type-aliases/RenderFailure.md)

##### Returns

`any`

#### adRenderSucceeded()?

> `optional` **adRenderSucceeded**: (`eventData`) => `any`

##### Parameters

• **eventData**: [`BidResponse`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/type-aliases/BidResponse.md)

##### Returns

`any`

#### addAdUnits()?

> `optional` **addAdUnits**: (`eventData`) => `any`

##### Parameters

• **eventData**: `void`

##### Returns

`any`

#### auctionDebug()?

> `optional` **auctionDebug**: (`eventData`) => `any`

##### Parameters

• **eventData**: [`AuctionDebugInfo`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/event/type-aliases/AuctionDebugInfo.md)

##### Returns

`any`

#### auctionEnd()?

> `optional` **auctionEnd**: (`eventData`) => `any`

##### Parameters

• **eventData**: [`AuctionObject`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/event/type-aliases/AuctionObject.md)

##### Returns

`any`

#### auctionInit()?

> `optional` **auctionInit**: (`eventData`) => `any`

##### Parameters

• **eventData**: [`AuctionObject`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/event/type-aliases/AuctionObject.md)

##### Returns

`any`

#### auctionTimeout()?

> `optional` **auctionTimeout**: (`eventData`) => `any`

##### Parameters

• **eventData**: [`AuctionObject`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/event/type-aliases/AuctionObject.md)

##### Returns

`any`

#### beforeBidderHttp()?

> `optional` **beforeBidderHttp**: (`eventData`) => `any`

##### Parameters

• **eventData**: [`BidderRequests`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/event/type-aliases/BidderRequests.md)

##### Returns

`any`

#### beforeRequestBids()?

> `optional` **beforeRequestBids**: (`eventData`) => `any`

##### Parameters

• **eventData**: [`BeforeRequestBidsAdUnitInfo`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/event/interfaces/BeforeRequestBidsAdUnitInfo.md)

##### Returns

`any`

#### bidAccepted()?

> `optional` **bidAccepted**: (`eventData`) => `any`

##### Parameters

• **eventData**: [`BidResponse`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/type-aliases/BidResponse.md)

##### Returns

`any`

#### bidAdjustment()?

> `optional` **bidAdjustment**: (`eventData`) => `any`

##### Parameters

• **eventData**: [`BidResponse`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/type-aliases/BidResponse.md)

##### Returns

`any`

#### bidRequested()?

> `optional` **bidRequested**: (`eventData`) => `any`

##### Parameters

• **eventData**: [`BidderRequests`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/event/type-aliases/BidderRequests.md)

##### Returns

`any`

#### bidResponse()?

> `optional` **bidResponse**: (`eventData`) => `any`

##### Parameters

• **eventData**: [`BidResponse`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/type-aliases/BidResponse.md)

##### Returns

`any`

#### bidTimeout()?

> `optional` **bidTimeout**: (`eventData`) => `any`

##### Parameters

• **eventData**: [`NoBidObject`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/event/type-aliases/NoBidObject.md)[]

##### Returns

`any`

#### bidWon()?

> `optional` **bidWon**: (`eventData`) => `any`

##### Parameters

• **eventData**: [`BidResponse`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/type-aliases/BidResponse.md)

##### Returns

`any`

#### bidderDone()?

> `optional` **bidderDone**: (`eventData`) => `any`

##### Parameters

• **eventData**: [`BidderRequests`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/event/type-aliases/BidderRequests.md)

##### Returns

`any`

#### noBid()?

> `optional` **noBid**: (`eventData`) => `any`

##### Parameters

• **eventData**: [`NoBidObject`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/event/type-aliases/NoBidObject.md)

##### Returns

`any`

#### requestBids()?

> `optional` **requestBids**: (`eventData`) => `any`

##### Parameters

• **eventData**: `void`

##### Returns

`any`

#### setTargeting()?

> `optional` **setTargeting**: (`eventData`) => `any`

##### Parameters

• **eventData**

##### Returns

`any`

#### tcf2Enforcement()?

> `optional` **tcf2Enforcement**: (`eventData`) => `any`

##### Parameters

• **eventData**: [`TCF2Enforcement`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/event/type-aliases/TCF2Enforcement.md)

##### Returns

`any`

***

### gvlid?

> `optional` **gvlid**: `number`

Global vendor list ID to use for the purpose of GDPR purpose 7 enforcement.

***

### method?

> `optional` **method**: `string`

HTTP method used to call url. Defaults to 'POST'

***

### sampling?

> `optional` **sampling**: `number`

Sampling rate, expressed as a number between 0 and 1. Data is collected only on this ratio
 of browser sessions.
Defaults to 1

***

### url

> **url**: `string`

Required. URL of the endpoint for data collection.
