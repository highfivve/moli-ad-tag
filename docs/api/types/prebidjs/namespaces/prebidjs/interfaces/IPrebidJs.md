# Interface: IPrebidJs

> > `readonly` `optional` **adUnits**: [`IAdUnit`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IAdUnit.md)[]

## Properties

### adUnits?

Contains all currently active ad units.

NOTE: this is an undocumented API and is only used to remove adUnits in a single page application
      environment. If you upgrade prebid, make sure this API is still available.

Works with prebid 1.38.0

***

### bidderSettings

> **bidderSettings**: [`IBidderSettings`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/type-aliases/IBidderSettings.md)

The bidderSettings object provides a way to define some behaviors for the platform and specific adapters.
The basic structure is a 'standard' section with defaults for all adapters, and then one or more
adapter-specific sections that override behavior for that bidder.

***

### libLoaded

> `readonly` **libLoaded**: `boolean`

indicates that the Prebid library has been loaded

***

### que

> **que**: `object`

Command queue on the `pbjs` window object.
All functions will be executed once pbjs is loaded.

#### push()

##### Parameters

• **callback**: `Function`

##### Returns

`void`

***

### registerSignalSources()?

> `optional` **registerSignalSources**: () => `void`

Registers the encrypted signal providers with googletag.

#### Returns

`void`

#### See

 - https://github.com/prebid/Prebid.js/issues/8532
 - https://github.com/prebid/prebid.github.io/issues/3830

***

### version

> `readonly` **version**: `string`

Prebid version

## Methods

### addAdUnits()

> **addAdUnits**(`adUnits`): `void`

Define ad units and their corresponding header bidding bidders' tag IDs.

#### Parameters

• **adUnits**: [`IAdUnit`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IAdUnit.md)[]

#### Returns

`void`

***

### aliasBidder()

> **aliasBidder**(`bidderCode`, `alias`, `options`?): `void`

Defining an alias can help avoid user confusion since it’s possible to send parameters to the same adapter
but in different contexts (e.g, The publisher uses "appnexus" for demand and also uses "newAlias" which is an
SSP partner that uses the "appnexus" adapter to serve their own unique demand).

#### Parameters

• **bidderCode**: `string`

• **alias**: `string`

• **options?**

`gvlid` IAB Global Vendor List ID for this alias for use with the TCF control module.
               - `useBaseGvlid` Flag determining if the GVL ID of the original adapter should be re-used. (PBJS 9.14+)

• **options.gvlid?**: `number`

• **options.useBaseGvlid?**: `boolean`

#### Returns

`void`

#### Example

#### See

https://docs.prebid.org/dev-docs/publisher-api-reference/aliasBidder.html

***

### clearAllAuctions()

> **clearAllAuctions**(): `void`

Utility to clear all ad units of bids. This is useful for testing or to clear caches in a
single page application.

#### Returns

`void`

#### See

https://docs.prebid.org/dev-docs/publisher-api-reference/clearAllAuctions.html

***

### convertCurrency()?

> `optional` **convertCurrency**(`cpm`, `fromCurrency`, `toCurrency`): `number`

Convert a cpm from a currency to another one.
This method is only available if the currency module (https://docs.prebid.org/dev-docs/modules/currency.html) is activated.

#### Parameters

• **cpm**: `number`

The cpm to convert.

• **fromCurrency**: `string`

The currency in which the current cpm is.

• **toCurrency**: `string`

The currency you want to convert the cpm to.

#### Returns

`number`

#### See

https://github.com/prebid/Prebid.js/blob/804295aa2dae0484d67891b73fcfc401ef8244f1/modules/currency.js#L127

***

### enableAnalytics()

> **enableAnalytics**(`adapters`): `void`

Enable sending analytics data to the analytics provider of your choice.

For usage, see Integrate with the [Prebid Analytics API](http://prebid.org/dev-docs/integrate-with-the-prebid-analytics-api.html)

#### Parameters

• **adapters**: [`AnalyticsAdapter`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/analytics/type-aliases/AnalyticsAdapter.md)[]

#### Returns

`void`

#### See

 - http://prebid.org/overview/analytics.html
 - http://prebid.org/dev-docs/integrate-with-the-prebid-analytics-api.html
 - https://docs.prebid.org/dev-docs/publisher-api-reference/enableAnalytics.html

***

### getAdserverTargeting()

> **getAdserverTargeting**(): `object`

This function returns the query string targeting parameters available at this moment for a given ad unit.

#### Returns

`object`

***

### getAllWinningBids()

> **getAllWinningBids**(): [`BidResponse`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/type-aliases/BidResponse.md)[]

#### Returns

[`BidResponse`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/type-aliases/BidResponse.md)[]

***

### getBidResponsesForAdUnitCode()

> **getBidResponsesForAdUnitCode**(`adUnitCode`): [`IBidsResponse`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidsResponse.md)

This function returns the bid responses at the given moment.

Note that prebidjs doesn't clean up old bid responses, so this function will return all bid responses
over time. You have to use clearAllAuctions() to clear the bid responses.

#### Parameters

• **adUnitCode**: `string`

#### Returns

[`IBidsResponse`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidsResponse.md)

#### See

 - https://docs.prebid.org/dev-docs/publisher-api-reference/getBidResponsesForAdUnitCode.html
 - https://docs.prebid.org/dev-docs/publisher-api-reference/getBidResponses.html

***

### getConfig()

> **getConfig**(): [`IPrebidJsConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IPrebidJsConfig.md)

Outputs the current prebid config.

#### Returns

[`IPrebidJsConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IPrebidJsConfig.md)

#### See

https://docs.prebid.org/dev-docs/publisher-api-reference/getConfig.html

***

### getHighestCpmBids()

> **getHighestCpmBids**(`adUnitCode`?): [`BidResponse`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/type-aliases/BidResponse.md)[]

Use this method to retrieve an array of winning bids.

with no argument, returns an array of winning bid objects for each ad unit on page.
when passed an ad unit code, returns an array with the winning bid object for that ad unit

#### Parameters

• **adUnitCode?**: `string`

optional filter for the given ad unit code

#### Returns

[`BidResponse`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/type-aliases/BidResponse.md)[]

#### See

https://docs.prebid.org/dev-docs/publisher-api-reference/getHighestCpmBids.html

***

### getUserIds()

> **getUserIds**(): [`UserIds`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/userSync/type-aliases/UserIds.md)

If you need to export the user IDs stored by Prebid User ID module, the `getUserIds()` function will return an
object formatted the same as bidRequest.userId.

#### Returns

[`UserIds`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/userSync/type-aliases/UserIds.md)

#### See

https://docs.prebid.org/dev-docs/modules/userId.html#exporting-user-ids

***

### getUserIdsAsync()

> **getUserIdsAsync**(): `Promise`\<[`UserIds`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/userSync/type-aliases/UserIds.md)\>

Returns a promise that resolves to the same value as `getUserIds()`, but only once all ID submodules have completed
initialization. This can also be used to synchronize calls to other ID accessors, e.g.

```
pbjs.getUserIdsAsync().then(() => {
  const eids = pbjs.getUserIdsAsEids(); // guaranteed to be completely initialized at this point
});
```

#### Returns

`Promise`\<[`UserIds`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/userSync/type-aliases/UserIds.md)\>

***

### mergeConfig()

> **mergeConfig**(`config`): `void`

This is the same as setConfig(options) except that it merges the supplied config into the structure rather than replacing it.

#### Parameters

• **config**: `Partial`\<[`IPrebidJsConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IPrebidJsConfig.md)\>

#### Returns

`void`

#### See

https://docs.prebid.org/dev-docs/publisher-api-reference/mergeConfig.html

***

### offEvent()

> **offEvent**\<`E`\>(`event`, `handler`, `id`?): `void`

Deregister

#### Type Parameters

• **E** *extends* keyof [`PrebidEventMap`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/event/interfaces/PrebidEventMap.md)

#### Parameters

• **event**: `E`

name of the event

• **handler**

callback handling the events

• **id?**: `string`

The optional id parameter provides more finely-grained event callback registration.
       This makes it possible to register callback events for a specific item in the event context

#### Returns

`void`

#### See

https://docs.prebid.org/dev-docs/publisher-api-reference.html#module_pbjs.onEvent

***

### onEvent()

> **onEvent**\<`E`\>(`event`, `handler`, `id`?): `void`

NOTE: this is a very rough typing. As prebid doesn't help you a lot with what is defined and what not,
      you have to try your own luck :(

#### Type Parameters

• **E** *extends* keyof [`PrebidEventMap`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/event/interfaces/PrebidEventMap.md)

#### Parameters

• **event**: `E`

name of the event

• **handler**

callback handling the events

• **id?**: `string`

The optional id parameter provides more finely-grained event callback registration.
       This makes it possible to register callback events for a specific item in the event context

#### Returns

`void`

#### See

https://docs.prebid.org/dev-docs/publisher-api-reference.html#module_pbjs.onEvent

***

### readConfig()

> **readConfig**(): [`IPrebidJsConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IPrebidJsConfig.md)

Outputs a clone of the current prebid config.

#### Returns

[`IPrebidJsConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IPrebidJsConfig.md)

#### See

https://docs.prebid.org/dev-docs/publisher-api-reference/readConfig.html

***

### refreshFpd()?

> `optional` **refreshFpd**(): `any`

This function is available when the  _First Party Data Enrichment Module_ is integrated.

If the publisher needs to refresh the enriched FPD after the first auction, this can be done using a function
provided by this module

#### Returns

`any`

#### See

https://docs.prebid.org/dev-docs/modules/enrichmentFpdModule.html

***

### refreshUserIds()

> **refreshUserIds**(`options`?, `callback`?): `Promise`\<[`UserIds`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/userSync/type-aliases/UserIds.md)\>

Force (re)initialization of ID submodules, regardless of `auctionDelay` / `syncDelay` settings.
Resolves to the same value as `getUserIds()` once the refresh is complete. A refresh that is
already in progress is canceled.

#### Parameters

• **options?**

• **options.submoduleNames?**: `string`[]

submodules to refresh. If omitted, all submodules are refreshed.

• **callback?**

called when the refresh is complete

#### Returns

`Promise`\<[`UserIds`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/userSync/type-aliases/UserIds.md)\>

#### See

https://docs.prebid.org/dev-docs/publisher-api-reference/refreshUserIds.html

***

### removeAdUnit()

> **removeAdUnit**(`adUnitCode`?): `void`

Remove adUnit from the pbjs configuration

#### Parameters

• **adUnitCode?**: `string` \| `string`[]

#### Returns

`void`

***

### renderAd()

> **renderAd**(`iframeDocument`, `adId`): `void`

This function will render the ad (based on params) in the given iframe document passed through.

Note that doc SHOULD NOT be the parent document page as we can’t doc.write() asynchronously.
This function is usually used in the ad server’s creative.

#### Parameters

• **iframeDocument**: `Document`

• **adId**: `string`

bid id to locate the ad

#### Returns

`void`

***

### requestBids()

> **requestBids**(`requestParam`?): `Promise`\<[`IRequestBidsResult`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IRequestBidsResult.md)\>

Request bids. When adUnits or adUnitCodes are not specified, request bids for all ad units added.

#### Parameters

• **requestParam?**: [`IRequestObj`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IRequestObj.md)

#### Returns

`Promise`\<[`IRequestBidsResult`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IRequestBidsResult.md)\>

***

### setBidderConfig()

> **setBidderConfig**(`configAndBidders`, `mergeFlag`?): `void`

This function is similar to setConfig, but is designed to support certain bidder-specific scenarios.

Configuration provided through the setConfig function is globally available to all bidder adapters.
This makes sense because most of these settings are global in nature. However, there are use cases where
different bidders require different data, or where certain parameters apply only to a given bidder.
Use `setBidderConfig` when you need to support these cases.

Note if you would like to add to existing config you can pass `true` for the optional second mergeFlag argument
like `setBidderConfig(options, true)`. If not passed, this argument defaults to false and setBidderConfig replaces
all values for specified bidders.

#### Parameters

• **configAndBidders**

• **configAndBidders.bidders**: [`BidderCode`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/type-aliases/BidderCode.md)[]

• **configAndBidders.config?**: `Partial`\<[`IPrebidJsConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IPrebidJsConfig.md)\>

• **mergeFlag?**: `boolean`

#### Returns

`void`

#### See

https://docs.prebid.org/dev-docs/publisher-api-reference/setBidderConfig.html

***

### setConfig()

> **setConfig**(`config`): `void`

supports a number of advanced configuration options

#### Parameters

• **config**: `Partial`\<[`IPrebidJsConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IPrebidJsConfig.md)\>

#### Returns

`void`

#### See

https://docs.prebid.org/dev-docs/publisher-api-reference/setConfig.html

***

### setTargetingForGPTAsync()

> **setTargetingForGPTAsync**(`adUnit`?): `void`

Set query string targeting on all GPT ad units. The logic for deciding query strings is described
in the section Configure AdServer Targeting. Note that this function has to be called after all
ad units on page are defined.

#### Parameters

• **adUnit?**: `string`[]

an array of adUnitCodes to set targeting for. If no array is specified all configured
                ad units will be used instead.
                The parameter is especially useful for lazy loading, e.g. when the targeting needs to be set
                for a specific ad unit that gets called lazily.

#### Returns

`void`

***

### triggerUserSyncs()

> **triggerUserSyncs**(): `void`

Trigger a manual user sync. This only works if you have set the `config.userSync.enableOverride` to `true`.

http://prebid.org/dev-docs/publisher-api-reference.html#setConfig-Configure-User-Syncing

#### Returns

`void`
