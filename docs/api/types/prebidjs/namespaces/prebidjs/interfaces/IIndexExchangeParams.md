# Interface: IIndexExchangeParams

> IndexExchange bid parameters.

## See

 - https://github.com/prebid/Prebid.js/blob/master/modules/ixBidAdapter.js
 - Documentation https://docs.prebid.org/dev-docs/bidders/ix.html

## Properties

### bidFloor?

> `readonly` `optional` **bidFloor**: `number`

Taken from source code:

#### See

https://github.com/prebid/Prebid.js/blob/3.9.0/modules/ixBidAdapter.js#L363-L371

You must set the `bidFloorCur` parameter as well if you set this

***

### bidFloorCur?

> `readonly` `optional` **bidFloorCur**: `"EUR"`

only required if the `bidFloor` parameter is set

***

### siteId

> `readonly` **siteId**: `string` \| `number`

An IX-specific identifier that is associated with a specific size on this ad unit. This is similar to
a placement ID or an ad unit ID that some other modules have.

***

### size?

> `readonly` `optional` **size**: [`number`, `number`]

The single size associated with the site ID. It should be one of the sizes listed in the ad unit under
`adUnits[].sizes` or `adUnits[].mediaTypes.banner.sizes`.

Note that the 'ix' Prebid Server bid adapter ignores this parameter.
