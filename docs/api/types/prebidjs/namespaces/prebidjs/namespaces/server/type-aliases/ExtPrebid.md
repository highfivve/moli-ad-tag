# Type Alias: ExtPrebid

> > **ExtPrebid**: `object`

## Type declaration

### analytics?

> `readonly` `optional` **analytics**: `object`

Custom properties that will be passed to analytics adapters.

### analytics.h5v

> **h5v**: `object`

Meta info about the versions of moli and of the publisher ad tag in use.

### analytics.h5v.adTagVersion?

> `optional` **adTagVersion**: `string`

replaced by configVersion

### analytics.h5v.configLabel?

> `optional` **configLabel**: `string`

information set by the configureFromEndpoint bundle

### analytics.h5v.configVariant?

> `optional` **configVariant**: `string`

Optional AB-test variant.
Is defined when the moliConfig version belongs to an A/B test variant. Otherwise it's the main variant

### analytics.h5v.configVersion?

> `optional` **configVersion**: `string`

information will come from the server

### analytics.h5v.moliVersion

> **moliVersion**: `string`

initial value comes from the server and is overridden during runtime by the ad tag

### cache?

> `readonly` `optional` **cache**: `object`

### cache.vastxml?

> `readonly` `optional` **vastxml**: `object`

### cache.vastxml.returnCreative

> `readonly` **returnCreative**: `boolean`

### returnallbidstatus?

> `readonly` `optional` **returnallbidstatus**: `boolean`

Prebid Server can be instructed to return additional SeatNonBid information about why bidders might not
have bid on certain adunits. You can get this extra information by setting `extPrebid.returnallbidstatus`
equal to `true`.

Note that client-side analytics adapters can receive this data by listening to the seatNonBid event.

#### See

[https://docs.prebid.org/prebid-server/endpoints/openrtb2/pbs-endpoint-auction.html#seat-non-bid]

### storedrequest?

> `readonly` `optional` **storedrequest**: [`StoredRequest`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/server/type-aliases/StoredRequest.md)

Stored Requests are also allowed on the BidRequest. These work exactly the same way, but support storing
properties like timeouts and price granularity.

#### See

https://docs.prebid.org/prebid-server/features/pbs-storedreqs-go.html

### targeting?

> `readonly` `optional` **targeting**: `object`

Targeting refers to strings which are sent to the adserver to make
header bidding possible.

`request.ext.prebid.targeting` is an optional property which causes
Prebid Server to set these params on the response at
`response.seatbid[i].bid[j].ext.prebid.targeting`.

### targeting.includebidderkeys?

> `readonly` `optional` **includebidderkeys**: `boolean`

Whether to include targeting for the best bid from each bidder in
`response.seatbid[].bid[]`

#### Efault

false.

### targeting.includeformat?

> `readonly` `optional` **includeformat**: `boolean`

Whether to include the "hb_format" targeting key.

#### Efault

false.

### targeting.includewinners?

> `readonly` `optional` **includewinners**: `boolean`

Whether to include targeting for the winning bids in
`response.seatbid[].bid[]`.

#### Efault

false.

### targeting.preferdeals?

> `readonly` `optional` **preferdeals**: `boolean`

If targeting is returned and this is true, PBS will choose the
highest value deal before choosing the highest value non-deal.

#### Default

```ts
false
```

### targeting.pricegranularity

> `readonly` **pricegranularity**: `object`

Defines how PBS quantizes bid prices into buckets

### targeting.pricegranularity.ranges

> `readonly` **ranges**: `Readonly`\<[`IPriceBucketConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/priceGranularity/interfaces/IPriceBucketConfig.md)\>

Non-overlapping price bucket definitions
