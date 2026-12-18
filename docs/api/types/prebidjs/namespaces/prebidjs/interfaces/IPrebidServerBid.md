# Interface: IPrebidServerBid

> The prebid server bid object is special as it doesn't user the `bidder` property, but rather a `module` property.

## See

 - https://github.com/prebid/Prebid.js/issues/7688
 - https://github.com/prebid/Prebid.js/issues/8668
 - https://github.com/prebid/Prebid.js/pull/9470
 - https://docs.prebid.org/dev-docs/adunit-reference.html#stored-imp

## Extends

- `Omit`\<[`IBidObject`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidObject.md)\<`any`, [`IPrebidServerBidParams`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IPrebidServerBidParams.md)\>, `"bidder"`\>

## Properties

### bidSource?

> `readonly` `optional` **bidSource**: [`BidSource`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/server/type-aliases/BidSource.md)

Only available with the s2sTesting module.
Overrides the global bidSource configuration

#### Inherited from

`Omit.bidSource`

***

### bidder?

> `readonly` `optional` **bidder**: `undefined`

bidder is not used and can be left out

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

`Omit.labelAll`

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

`Omit.labelAny`

***

### module

> `readonly` **module**: `"pbsBidAdapter"`

***

### ortb2Imp

> `readonly` **ortb2Imp**: [`IOrtb2Imp`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IOrtb2Imp.md) & `object`

#### Type declaration

##### ext?

> `readonly` `optional` **ext**: `object`

##### ext.prebid

> `readonly` **prebid**: [`IOrtb2ImpPrebid`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IOrtb2ImpPrebid.md) & `object`

###### Type declaration

###### storedrequest

> `readonly` **storedrequest**: [`IOrtb2ImpStoredRequest`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IOrtb2ImpStoredRequest.md)

stored request is required for prebid server calls

***

### params

> `readonly` **params**: [`IPrebidServerBidParams`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IPrebidServerBidParams.md)

Bid request parameters for a given bidder. For allowed params, see the [bidder param reference](https://prebid.org/dev-docs/bidders.html).

#### See

https://prebid.org/dev-docs/bidders.html

#### Overrides

`Omit.params`
