# Interface: IRequestObj

> Request bids. When adUnits or adUnitCodes are not specified, request bids for all ad units added.

## Properties

### adUnitCodes?

> `optional` **adUnitCodes**: `string`[]

adUnit codes to request. Use this or requestObj.adUnits

***

### adUnits?

> `optional` **adUnits**: [`IAdUnit`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IAdUnit.md)[]

AdUnitObjects to request. Use this or requestObj.adUnitCodes

***

### auctionId?

> `readonly` `optional` **auctionId**: `string`

Defines an auction ID to be used rather than having the system generate one.

This can be useful if there are multiple wrappers on a page and a single auction ID
is desired to tie them together in analytics.

***

### bidsBackHandler()?

> `readonly` `optional` **bidsBackHandler**: (`bidResponses`, `timedOut`, `auctionId`) => `void`

Callback to execute when all the bid responses are back or the timeout hits.

#### Parameters

• **bidResponses**: `undefined` \| [`IBidResponsesMap`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidResponsesMap.md)

contains all valid SSP responses

• **timedOut**: `boolean`

true if the handler was called due to hitting the timeout. false others

• **auctionId**: `string`

bids back for auction

#### Returns

`void`

***

### labels?

> `readonly` `optional` **labels**: `string`[]

Defines labels that may be matched on ad unit targeting conditions.

***

### ortb2?

> `readonly` `optional` **ortb2**: [`PrebidFirstPartyData`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/firstpartydata/interfaces/PrebidFirstPartyData.md)

Additional first-party data to use for this auction only

#### See

https://docs.prebid.org/features/firstPartyData.html

***

### timeout?

> `readonly` `optional` **timeout**: `number`

Timeout for requesting the bids specified in milliseconds

***

### ttlBuffer?

> `readonly` `optional` **ttlBuffer**: `number`

TTL buffer override for this auction.

#### See

[`setConfig({ttlBuffer})`](https://docs.prebid.org/dev-docs/publisher-api-reference/setConfig.html#setConfig-ttlBuffer)
