# Interface: IBidResponse

> Bid response object.

## Concrete BidResponse types

You can add specific response types for every header bid if necessary by

1. Creating a new interface that extends IBidResponse
2. Narrow the `bidder` property to the header bidder, e.g.
   readonly bidder: typeof GumGum
3. Add the interface to the `BidResponse` union type
4. Match on the `bidder` (acts as the union discriminator) to get the specific response you want.

## Extended by

- [`IGenericBidResponse`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IGenericBidResponse.md)
- [`IGumGumBidResponse`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IGumGumBidResponse.md)

## Properties

### ad

> `readonly` **ad**: `any`

the actual creative
Most of the time this a string containing the markup, but in some cases it's an object with more information.

***

### adId

> `readonly` **adId**: `string`

The unique identifier of a bid creative.

***

### adUnitCode

> `readonly` **adUnitCode**: `string`

The `code` property in the adUnit object. This is usually the `domId` of the ad unit.

***

### adserverTargeting

> `readonly` **adserverTargeting**: [`AdServerTargeting`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/type-aliases/AdServerTargeting.md)

Contains all the adserver targeting parameters

***

### auctionId

> `readonly` **auctionId**: `string`

the unique prebid auction ID in which this bid response was created

***

### bidder

> `readonly` **bidder**: [`BidderCode`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/type-aliases/BidderCode.md)

The bidder code.

***

### cpm

> `readonly` **cpm**: `number`

The exact bid price from the bidder.

***

### creativeId?

> `readonly` `optional` **creativeId**: `number`

***

### currency

> `readonly` **currency**: `string`

The currency of the bid

***

### dealId?

> `readonly` `optional` **dealId**: `string`

If the bid is associated with a Deal, this field contains the deal ID.

#### See

https://docs.prebid.org/adops/deals.html

***

### height?

> `readonly` `optional` **height**: `number`

The height of the returned creative size.
can be undefined for native / outstream media types

***

### mediaType

> `readonly` **mediaType**: `"banner"` \| `"video"` \| `"display"`

The media type of the bid response

***

### meta?

> `readonly` `optional` **meta**: `object`

Additional meta data for this bid response

#### advertiserDomains?

> `readonly` `optional` **advertiserDomains**: `string`[]

A list of advertiser domains this bid is for.
This field is populated by at least some bidders.

#### brandId?

> `readonly` `optional` **brandId**: `number`

Seen on IX bids

#### brandName?

> `readonly` `optional` **brandName**: `string`

Seen on IX bids

#### networkId?

> `readonly` `optional` **networkId**: `string`

Seen on IX bids

#### networkName?

> `readonly` `optional` **networkName**: `string`

Seen on Criteo bids

***

### native

> `readonly` **native**: `object`

Contains native key value pairs.

#### address?

> `readonly` `optional` **address**: `string`

#### body?

> `readonly` `optional` **body**: `string`

#### body2?

> `readonly` `optional` **body2**: `string`

#### clickTrackers?

> `readonly` `optional` **clickTrackers**: `string`[]

#### clickUrl?

> `readonly` `optional` **clickUrl**: `string`

#### cta?

> `readonly` `optional` **cta**: `string`

#### displayUrl?

> `readonly` `optional` **displayUrl**: `string`

#### downloads?

> `readonly` `optional` **downloads**: `string`

#### image?

> `readonly` `optional` **image**: `object`

#### image.height

> `readonly` **height**: `number`

#### image.url

> `readonly` **url**: `string`

#### image.width

> `readonly` **width**: `number`

#### impressionTrackers?

> `readonly` `optional` **impressionTrackers**: `string`[]

#### javascriptTrackers?

> `readonly` `optional` **javascriptTrackers**: `string`

#### likes?

> `readonly` `optional` **likes**: `any`

#### phone?

> `readonly` `optional` **phone**: `string`

#### price?

> `readonly` `optional` **price**: `string`

#### privacyLink?

> `readonly` `optional` **privacyLink**: `string`

#### rating?

> `readonly` `optional` **rating**: `string`

#### salePrice?

> `readonly` `optional` **salePrice**: `string`

#### sponsoredBy?

> `readonly` `optional` **sponsoredBy**: `string`

#### title?

> `readonly` `optional` **title**: `string`

***

### netRevenue

> `readonly` **netRevenue**: `boolean`

True if the CPM is the one this bidder will pay

***

### originalCpm?

> `readonly` `optional` **originalCpm**: `number`

***

### originalCurrency

> `readonly` **originalCurrency**: `string`

If currencyModule performed any currency conversion, this is the original currency.

***

### pbAg

> `readonly` **pbAg**: `string`

price bucket: 'auto granularity'

***

### pbCg

> `readonly` **pbCg**: `string`

price bucket: 'custom granularity'

***

### pbDg

> `readonly` **pbDg**: `string`

price bucket: 'dense granularity'

***

### pbHg

> `readonly` **pbHg**: `string`

price bucket: 'high granularity'

***

### pbLg

> `readonly` **pbLg**: `string`

price bucket: 'low granularity'

***

### pbMg

> `readonly` **pbMg**: `string`

price bucket: 'medium granularity'

***

### requestId

> `readonly` **requestId**: `string`

The unique identifier of a bid creative. It’s used by the line item’s creative

***

### requestTimestamp

> `readonly` **requestTimestamp**: `number`

***

### responseTimestamp

> `readonly` **responseTimestamp**: `number`

***

### size

> `readonly` **size**: `string`

#### Example

```ts
728x90
```

***

### source

> `readonly` **source**: `"s2s"` \| `"client"`

Origin of the bid

***

### status?

> `readonly` `optional` **status**: `"rendered"` \| `"targetingSet"`

Status of the bid. Possible values: targetingSet, rendered

***

### statusMessage

> `readonly` **statusMessage**: `"Bid returned empty or error response"` \| `"Bid available"`

The bid’s status message

***

### timeToRespond

> `readonly` **timeToRespond**: `number`

***

### ttl?

> `readonly` `optional` **ttl**: `number`

(propably optional) - the time to live for this bid response in seconds

***

### vastImpUrl?

> `readonly` `optional` **vastImpUrl**: `string`

***

### vastXml?

> `readonly` `optional` **vastXml**: `string`

***

### width?

> `readonly` `optional` **width**: `number`

The width of the returned creative size.
can be undefined for native / outstream media types
