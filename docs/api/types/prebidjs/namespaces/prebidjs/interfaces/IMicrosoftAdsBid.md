# Interface: IMicrosoftAdsBid

> Microsoft Ads bid object. Replaces the deprecated AppNexus adapter.

## See

https://docs.prebid.org/dev-docs/bidders/msft.html

## Extends

- [`IBidObject`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidObject.md)\<*typeof* [`MicrosoftAds`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/variables/MicrosoftAds.md), [`IMicrosoftAdsParams`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/type-aliases/IMicrosoftAdsParams.md)\>

## Properties

### bidSource?

> `readonly` `optional` **bidSource**: [`BidSource`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/server/type-aliases/BidSource.md)

Only available with the s2sTesting module.
Overrides the global bidSource configuration

#### Inherited from

[`IBidObject`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidObject.md).[`bidSource`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidObject.md#bidsource)

***

### bidder

> `readonly` **bidder**: `"msft"`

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

> `readonly` **params**: [`IMicrosoftAdsParams`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/type-aliases/IMicrosoftAdsParams.md)

Bid request parameters for a given bidder. For allowed params, see the [bidder param reference](https://prebid.org/dev-docs/bidders.html).

#### See

https://prebid.org/dev-docs/bidders.html

#### Inherited from

[`IBidObject`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidObject.md).[`params`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidObject.md#params)
