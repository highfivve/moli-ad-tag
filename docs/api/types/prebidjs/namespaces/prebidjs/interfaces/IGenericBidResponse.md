# Interface: IGenericBidResponse

> Bid response object.

## Concrete BidResponse types

You can add specific response types for every header bid if necessary by

1. Creating a new interface that extends IBidResponse
2. Narrow the `bidder` property to the header bidder, e.g.
   readonly bidder: typeof GumGum
3. Add the interface to the `BidResponse` union type
4. Match on the `bidder` (acts as the union discriminator) to get the specific response you want.

## Extends

- [`IBidResponse`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidResponse.md)

## Properties

### ad

> `readonly` **ad**: `any`

the actual creative
Most of the time this a string containing the markup, but in some cases it's an object with more information.

#### Inherited from

[`IBidResponse`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidResponse.md).[`ad`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidResponse.md#ad)

***

### adId

> `readonly` **adId**: `string`

The unique identifier of a bid creative.

#### Inherited from

[`IBidResponse`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidResponse.md).[`adId`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidResponse.md#adid)

***

### adUnitCode

> `readonly` **adUnitCode**: `string`

The `code` property in the adUnit object. This is usually the `domId` of the ad unit.

#### Inherited from

[`IBidResponse`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidResponse.md).[`adUnitCode`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidResponse.md#adunitcode)

***

### adserverTargeting

> `readonly` **adserverTargeting**: [`AdServerTargeting`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/type-aliases/AdServerTargeting.md)

Contains all the adserver targeting parameters

#### Inherited from

[`IBidResponse`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidResponse.md).[`adserverTargeting`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidResponse.md#adservertargeting)

***

### auctionId

> `readonly` **auctionId**: `string`

the unique prebid auction ID in which this bid response was created

#### Inherited from

[`IBidResponse`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidResponse.md).[`auctionId`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidResponse.md#auctionid)

***

### bidder

> `readonly` **bidder**: `"adagio"` \| `"amx"` \| `"aduptech"` \| `"adf"` \| `"aps"` \| `"connectad"` \| `"criteo"` \| `"cwire"` \| `"appnexusAst"` \| `"appnexus"` \| `"msft"` \| `"missena"` \| `"equativ"` \| `"improvedigital"` \| `"ix"` \| `"invibes"` \| `"inmobi"` \| `"nanointeractive"` \| `"nextMillennium"` \| `"pubmatic"` \| `"pubstack"` \| `"ogury"` \| `"oms"` \| `"onetag"` \| `"openx"` \| `"smartadserver"` \| `"smartx"` \| `"smilewanted"` \| `"unruly"` \| `"taboola"` \| `"teads"` \| `"ttd"` \| `"triplelift"` \| `"yieldlab"` \| `"seedingAlliance"` \| `"seedtag"` \| `"spotx"` \| `"showheroesBs"` \| `"stailamedia"` \| `"stroeerCore"` \| `"xhb"` \| `"dspx"` \| `"ra"` \| `"rubicon"` \| `"rads"` \| `"visx"` \| `"vlyby"` \| `"orbidder"`

The bidder code.

Excludes all the bidder codes which have a more specific implementation.
Add more bidders by extending the union type, e.g.

```
Exclude<BidderCode, typeof AppNexusAst>;
```

#### Overrides

[`IBidResponse`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidResponse.md).[`bidder`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidResponse.md#bidder)

***

### bidderCode

> `readonly` **bidderCode**: `"adagio"` \| `"amx"` \| `"aduptech"` \| `"adf"` \| `"aps"` \| `"connectad"` \| `"criteo"` \| `"cwire"` \| `"appnexusAst"` \| `"appnexus"` \| `"msft"` \| `"missena"` \| `"equativ"` \| `"improvedigital"` \| `"ix"` \| `"invibes"` \| `"inmobi"` \| `"nanointeractive"` \| `"nextMillennium"` \| `"pubmatic"` \| `"pubstack"` \| `"ogury"` \| `"oms"` \| `"onetag"` \| `"openx"` \| `"smartadserver"` \| `"smartx"` \| `"smilewanted"` \| `"unruly"` \| `"taboola"` \| `"teads"` \| `"ttd"` \| `"triplelift"` \| `"yieldlab"` \| `"seedingAlliance"` \| `"seedtag"` \| `"spotx"` \| `"showheroesBs"` \| `"stailamedia"` \| `"stroeerCore"` \| `"xhb"` \| `"dspx"` \| `"ra"` \| `"rubicon"` \| `"rads"` \| `"visx"` \| `"vlyby"` \| `"orbidder"`

The bidder code.

Excludes all the bidder codes which have a more specific implementation.
Add more bidders by extending the union type, e.g.

```
Exclude<BidderCode, typeof AppNexusAst>;
```

***

### cpm

> `readonly` **cpm**: `number`

The exact bid price from the bidder.

#### Inherited from

[`IBidResponse`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidResponse.md).[`cpm`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidResponse.md#cpm)

***

### creativeId?

> `readonly` `optional` **creativeId**: `number`

#### Inherited from

[`IBidResponse`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidResponse.md).[`creativeId`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidResponse.md#creativeid)

***

### currency

> `readonly` **currency**: `string`

The currency of the bid

#### Inherited from

[`IBidResponse`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidResponse.md).[`currency`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidResponse.md#currency)

***

### dealId?

> `readonly` `optional` **dealId**: `string`

If the bid is associated with a Deal, this field contains the deal ID.

#### See

https://docs.prebid.org/adops/deals.html

#### Inherited from

[`IBidResponse`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidResponse.md).[`dealId`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidResponse.md#dealid)

***

### height?

> `readonly` `optional` **height**: `number`

The height of the returned creative size.
can be undefined for native / outstream media types

#### Inherited from

[`IBidResponse`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidResponse.md).[`height`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidResponse.md#height)

***

### mediaType

> `readonly` **mediaType**: `"banner"` \| `"video"` \| `"display"`

The media type of the bid response

#### Inherited from

[`IBidResponse`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidResponse.md).[`mediaType`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidResponse.md#mediatype)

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

#### Inherited from

[`IBidResponse`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidResponse.md).[`meta`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidResponse.md#meta)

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

#### Inherited from

[`IBidResponse`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidResponse.md).[`native`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidResponse.md#native)

***

### netRevenue

> `readonly` **netRevenue**: `boolean`

True if the CPM is the one this bidder will pay

#### Inherited from

[`IBidResponse`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidResponse.md).[`netRevenue`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidResponse.md#netrevenue)

***

### originalCpm?

> `readonly` `optional` **originalCpm**: `number`

#### Inherited from

[`IBidResponse`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidResponse.md).[`originalCpm`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidResponse.md#originalcpm)

***

### originalCurrency

> `readonly` **originalCurrency**: `string`

If currencyModule performed any currency conversion, this is the original currency.

#### Inherited from

[`IBidResponse`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidResponse.md).[`originalCurrency`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidResponse.md#originalcurrency)

***

### pbAg

> `readonly` **pbAg**: `string`

price bucket: 'auto granularity'

#### Inherited from

[`IBidResponse`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidResponse.md).[`pbAg`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidResponse.md#pbag)

***

### pbCg

> `readonly` **pbCg**: `string`

price bucket: 'custom granularity'

#### Inherited from

[`IBidResponse`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidResponse.md).[`pbCg`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidResponse.md#pbcg)

***

### pbDg

> `readonly` **pbDg**: `string`

price bucket: 'dense granularity'

#### Inherited from

[`IBidResponse`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidResponse.md).[`pbDg`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidResponse.md#pbdg)

***

### pbHg

> `readonly` **pbHg**: `string`

price bucket: 'high granularity'

#### Inherited from

[`IBidResponse`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidResponse.md).[`pbHg`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidResponse.md#pbhg)

***

### pbLg

> `readonly` **pbLg**: `string`

price bucket: 'low granularity'

#### Inherited from

[`IBidResponse`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidResponse.md).[`pbLg`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidResponse.md#pblg)

***

### pbMg

> `readonly` **pbMg**: `string`

price bucket: 'medium granularity'

#### Inherited from

[`IBidResponse`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidResponse.md).[`pbMg`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidResponse.md#pbmg)

***

### requestId

> `readonly` **requestId**: `string`

The unique identifier of a bid creative. It’s used by the line item’s creative

#### Inherited from

[`IBidResponse`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidResponse.md).[`requestId`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidResponse.md#requestid)

***

### requestTimestamp

> `readonly` **requestTimestamp**: `number`

#### Inherited from

[`IBidResponse`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidResponse.md).[`requestTimestamp`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidResponse.md#requesttimestamp)

***

### responseTimestamp

> `readonly` **responseTimestamp**: `number`

#### Inherited from

[`IBidResponse`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidResponse.md).[`responseTimestamp`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidResponse.md#responsetimestamp)

***

### size

> `readonly` **size**: `string`

#### Example

```ts
728x90
```

#### Inherited from

[`IBidResponse`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidResponse.md).[`size`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidResponse.md#size)

***

### source

> `readonly` **source**: `"s2s"` \| `"client"`

Origin of the bid

#### Inherited from

[`IBidResponse`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidResponse.md).[`source`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidResponse.md#source)

***

### status?

> `readonly` `optional` **status**: `"rendered"` \| `"targetingSet"`

Status of the bid. Possible values: targetingSet, rendered

#### Inherited from

[`IBidResponse`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidResponse.md).[`status`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidResponse.md#status)

***

### statusMessage

> `readonly` **statusMessage**: `"Bid returned empty or error response"` \| `"Bid available"`

The bid’s status message

#### Inherited from

[`IBidResponse`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidResponse.md).[`statusMessage`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidResponse.md#statusmessage)

***

### timeToRespond

> `readonly` **timeToRespond**: `number`

#### Inherited from

[`IBidResponse`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidResponse.md).[`timeToRespond`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidResponse.md#timetorespond)

***

### ttl?

> `readonly` `optional` **ttl**: `number`

(propably optional) - the time to live for this bid response in seconds

#### Inherited from

[`IBidResponse`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidResponse.md).[`ttl`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidResponse.md#ttl)

***

### vastImpUrl?

> `readonly` `optional` **vastImpUrl**: `string`

#### Inherited from

[`IBidResponse`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidResponse.md).[`vastImpUrl`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidResponse.md#vastimpurl)

***

### vastXml?

> `readonly` `optional` **vastXml**: `string`

#### Inherited from

[`IBidResponse`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidResponse.md).[`vastXml`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidResponse.md#vastxml)

***

### width?

> `readonly` `optional` **width**: `number`

The width of the returned creative size.
can be undefined for native / outstream media types

#### Inherited from

[`IBidResponse`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidResponse.md).[`width`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidResponse.md#width-1)
