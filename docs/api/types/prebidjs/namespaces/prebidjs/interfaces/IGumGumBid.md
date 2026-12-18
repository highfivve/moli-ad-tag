# Interface: IGumGumBid

> GumGum has a few special fields to determine the actual "product" being requested.

## GumGum Bid params

`data.pi`:
- `2` : inscreen
- `3` : inslot
- `5` : native (ICV)
- `6` : invideo
- `7` : video
- `8` : skins

## See

 - https://docs.prebid.org/dev-docs/bidders/gumgum.html
 - https://github.com/prebid/Prebid.js/blob/822c09e5e10077528431054e90073bc4d58099f7/modules/gumgumBidAdapter.js#L355-L370

## Extends

- [`IBidObject`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidObject.md)\<*typeof* [`GumGum`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/variables/GumGum.md), [`IGumGumParams`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IGumGumParams.md)\>

## Properties

### bidSource?

> `readonly` `optional` **bidSource**: [`BidSource`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/server/type-aliases/BidSource.md)

Only available with the s2sTesting module.
Overrides the global bidSource configuration

#### Inherited from

[`IBidObject`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidObject.md).[`bidSource`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidObject.md#bidsource)

***

### bidder

> `readonly` **bidder**: `"gumgum"`

Unique code identifying the bidder. For bidder codes, see the [bidder param reference](https://prebid.org/dev-docs/bidders.html).

#### See

https://prebid.org/dev-docs/bidders.html

#### Inherited from

[`IBidObject`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidObject.md).[`bidder`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidObject.md#bidder)

***

### labelAll?

> `readonly` `optional` **labelAll**: `string`[]

Used for [conditional ads](https://prebid.org/dev-docs/conditional-ad-units.html).
Works with sizeConfig argument to [pbjs.setConfig](https://prebid.org/dev-docs/publisher-api-reference.html#setConfig-Configure-Responsive-Ads).

Note: will be removed by the ad tag and thus hidden for prebid

#### See

 - https://prebid.org/dev-docs/conditional-ad-units.html
 - https://prebid.org/dev-docs/publisher-api-reference.html#setConfig-Configure-Responsive-Ads

#### Inherited from

[`IBidObject`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidObject.md).[`labelAll`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidObject.md#labelall)

***

### labelAny?

> `readonly` `optional` **labelAny**: `string`[]

Used for [conditional ads](https://prebid.org/dev-docs/conditional-ad-units.html).
Works with sizeConfig argument to [pbjs.setConfig](https://prebid.org/dev-docs/publisher-api-reference.html#setConfig-Configure-Responsive-Ads).

Note: will be removed by the ad tag and thus hidden for prebid

#### See

 - https://prebid.org/dev-docs/conditional-ad-units.html
 - https://prebid.org/dev-docs/publisher-api-reference.html#setConfig-Configure-Responsive-Ads

#### Inherited from

[`IBidObject`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidObject.md).[`labelAny`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidObject.md#labelany)

***

### params

> `readonly` **params**: [`IGumGumParams`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IGumGumParams.md)

Bid request parameters for a given bidder. For allowed params, see the [bidder param reference](https://prebid.org/dev-docs/bidders.html).

#### See

https://prebid.org/dev-docs/bidders.html

#### Inherited from

[`IBidObject`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidObject.md).[`params`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidObject.md#params)
