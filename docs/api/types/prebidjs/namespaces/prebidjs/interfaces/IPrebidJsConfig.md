# Interface: IPrebidJsConfig

> Contains various configuration options for prebid. The type is not complete. Only the necessary configuration
> options are listed here.

## Global Prebid Configuration

NOTE: modules can extend this configuration as well, so you may find the information in various prebid
      documentation pages. One example is the consentModule.

## See

https://prebid.org/dev-docs/publisher-api-reference.html#module_pbjs.setConfig

## Extends

- `IImproveDigitalConfig`.`IRubiconConfig`.`IIndexExchangeConfig`.`IAdagioConfig`.`INextMillenniumConfig`.`IApsConfig`

## Properties

### adagio?

> `readonly` `optional` **adagio**: `object`

Global Adagio property

#### siteId?

> `readonly` `optional` **siteId**: `string`

a global `siteId` is a shortcut to facilitate the integration for publisher.

#### useAdUnitCodeAsPlacement?

> `readonly` `optional` **useAdUnitCodeAsPlacement**: `boolean`

Edge case. Useful when Prebid Manager cannot handle properly params setting

#### Inherited from

`IAdagioConfig.adagio`

***

### allowActivities?

> `readonly` `optional` **allowActivities**: [`IAllowActivities`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/activitycontrols/interfaces/IAllowActivities.md)

***

### analyticsLabels?

> `readonly` `optional` **analyticsLabels**: `Object`

Prebid events can carry an object of analytics labels that annotate the payload with experiment, rollout, or
troubleshooting context. Custom labels can be declared through this configuration.

#### See

https://docs.prebid.org/dev-docs/integrate-with-the-prebid-analytics-api

***

### aps?

> `readonly` `optional` **aps**: `object`

Global APS property

#### accountID

> `readonly` **accountID**: `string` \| `number`

APS-provided account ID used for APS bidding and telemetry state isolation.

#### creativeURL?

> `readonly` `optional` **creativeURL**: `string`

Optional script URL for banner creative rendering.

#### debug?

> `readonly` `optional` **debug**: `boolean`

Toggle APS debug mode in bid request URL construction.

#### debugURL?

> `readonly` `optional` **debugURL**: `string`

Optional override of the APS bid endpoint.

#### renderMethod?

> `readonly` `optional` **renderMethod**: `string`

Optional render mode used by APS debug signaling.

#### telemetry?

> `readonly` `optional` **telemetry**: `boolean`

Enable or disable adapter telemetry events.

#### Inherited from

`IApsConfig.aps`

***

### auctionOptions?

> `readonly` `optional` **auctionOptions**: [`IAuctionOptionsConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/auctionOptions/interfaces/IAuctionOptionsConfig.md)

The auctionOptions object controls aspects related to auctions.

#### See

https://docs.prebid.org/dev-docs/publisher-api-reference/setConfig.html#auction-options

***

### bidCacheFilterFunction()?

> `readonly` `optional` **bidCacheFilterFunction**: (`bid`) => `boolean`

When Bid Caching is turned on, a custom Filter Function can be defined to gain more granular control over which
“cached” bids can be used. This function will only be called for “cached” bids from previous auctions, not
“current” bids from the most recent auction. The function should take a single bid object argument, and return
true to use the cached bid, or false to not use the cached bid. For Example, to turn on Bid Caching, but exclude
cached video bids, you could do this:

#### Parameters

• **bid**: `any`

#### Returns

`boolean`

#### Example

```javascript
pbjs.setConfig({
    useBidCache: true,
    bidCacheFilterFunction: bid => bid.mediaType !== 'video'
});
```

***

### bidderSequence?

> `readonly` `optional` **bidderSequence**: `"random"` \| `"fixed"`

Set the order in which bidders are called.

#### Default

`'random'`

***

### bidderTimeout?

> `readonly` `optional` **bidderTimeout**: `number`

global bidder timeout

***

### consentManagement?

> `readonly` `optional` **consentManagement**: [`IConsentManagementConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/consent/interfaces/IConsentManagementConfig.md)

'Consent Management' module configuration

#### See

https://prebid.org/dev-docs/modules/consentManagement.html

***

### consistentTIDs?

> `readonly` `optional` **consistentTIDs**: `boolean`

From version 10.9.0 - 10.13.0 transaction IDs are unique for each bidder and cannot be used to correlate requests
from different sources, even when enableTIDs is set.

From version 10.14.0+ when enableTIDs is set you can also pass consistentTIDs set to true to get transaction IDs
behavior prior to version 10.9.0 (global vs bidder specific TIDs)

#### See

https://docs.prebid.org/dev-docs/publisher-api-reference/setConfig.html#enable-sharing-of-transaction-ids

***

### currency?

> `readonly` `optional` **currency**: [`ICurrencyConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/currency/interfaces/ICurrencyConfig.md)

The configuration for the currency module

https://prebid.org/dev-docs/modules/currency.html

***

### debug?

> `readonly` `optional` **debug**: `boolean`

Turn on debugging

***

### deviceAccess?

> `readonly` `optional` **deviceAccess**: `boolean`

You can prevent Prebid.js from reading or writing cookies or HTML localstorage by setting this flag:

```js
pbjs.setConfig({ deviceAccess: false });
```

This can be useful in GDPR, CCPA, COPPA or other privacy scenarios where a publisher has determined that
header bidding should not read from or write the user’s device.

***

### disableAjaxTimeout?

> `readonly` `optional` **disableAjaxTimeout**: `boolean`

Prebid core adds a timeout on XMLHttpRequest request to terminate the request once auction is timedout.
Since Prebid is ignoring all the bids after timeout it does not make sense to continue the request after timeout.
However, you have the option to disable this by using

#### Example

```js
pbjs.setConfig({ disableAjaxTimeout: true });
```

***

### disabledSendingStatisticData?

> `readonly` `optional` **disabledSendingStatisticData**: `boolean`

The disabledSendingStatisticData parameter disables sending statistics data to the
nextMillennium server, such as bidRequested, bidResponse, noBid and bidTimeout events.

An example of enabling this option:

```javascript
pbjs.setBidderConfig({
  bidders: ['nextMillennium'],
  config: {
    disabledSendingStatisticData: true,
  },
})
```

#### Inherited from

`INextMillenniumConfig.disabledSendingStatisticData`

***

### enableSendAllBids?

> `readonly` `optional` **enableSendAllBids**: `boolean`

After this method is called, Prebid.js will generate bid keywords for all bids, instead of the default behavior
of only sending the top winning bid to the ad server.

With the sendAllBids mode enabled, your page can send all bid keywords to your ad server. Your ad server will see
all the bids, then make the ultimate decision on which one will win. Some ad servers, such as DFP, can then
generate reporting on historical bid prices from all bidders.

Note that this config option must be called before pbjs.setTargetingForGPTAsync() or pbjs.getAdserverTargeting().

After this option is set, pbjs.getAdserverTargeting() will give you the below JSON (example).
pbjs.setTargetingForGPTAsync() will apply the below keywords in the JSON to GPT (example below)

Default: true

***

### enableTIDs?

> `readonly` `optional` **enableTIDs**: `boolean`

These identifiers are extremely powerful for discrepancy reconciliation, ad quality investigations, consent
audits, and a huge range of other applications. They also allow data appended to different requests (e.g. dealIds)
to be commingled downstream. For this reason, our publisher committee and Prebid.org counsel have decided to
require publisher opt-in to their inclusion in the bid stream. This means Prebid engineering changed every
openrtb request in the project to potentially transmit a null in these fields. Comments were added to bid
adapters not using OpenRTB that send them over the wire to confirm they can accept null values.

***

### eventHistoryTTL?

> `readonly` `optional` **eventHistoryTTL**: `number`

By default, Prebid keeps in memory a log of every event since the initial page load, and makes it available to
analytics adapters and getEvents(). This can cause high memory usage on long-running single-page apps;
you can set a limit on how long events are preserved with eventHistoryTTL

***

### floors?

> `readonly` `optional` **floors**: [`IFloorConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/floors/interfaces/IFloorConfig.md)

Floor price configuration

Requires the prebid floor price module to be enabled

#### See

https://docs.prebid.org/dev-docs/modules/floors.html#floors-defined-in-the-adunit

***

### gptPreAuction?

> `readonly` `optional` **gptPreAuction**: [`GptPreAuctionConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/gptPreAuction/interfaces/GptPreAuctionConfig.md)

_GPT Pre-Auction Module_ must be enabled.

#### See

https://docs.prebid.org/dev-docs/modules/gpt-pre-auction.html

***

### gvlMapping?

> `readonly` `optional` **gvlMapping**: `Record`\<`string`, `number`\>

Prebid offers an additional gvl mapping configuration that allows us to defined GVL IDs
for a module or bidder by name.

This is useful in various cases

1. bidders that do not have a GVL ID defined in their adapter yet
2. bidders where we use aliases. The alias is not part of the registry

This is the static variant of the runtime configuration option through `pbjs.aliasBidder`

#### See

 - https://docs.prebid.org/dev-docs/modules/tcfControl.html#page-integration
 - https://docs.prebid.org/dev-docs/publisher-api-reference/aliasBidder.html

***

### improvedigital?

> `readonly` `optional` **improvedigital**: `object`

Global Improve Digital property

#### singleRequest

> `readonly` **singleRequest**: `boolean`

Enable the single request mode, which will send all bids in one request.

Available since prebid 1.37.0

#### usePrebidSizes

> `readonly` **usePrebidSizes**: `boolean`

By default, the adapter doesn't send Prebid ad unit sizes to Improve Digital's ad server
and the sizes defined for each placement in the Polaris platform will be used.

This configuration makes improve use the prebid sizes parameter.

Available since prebid 2.8.0

#### Inherited from

`IImproveDigitalConfig.improvedigital`

***

### maxNestedIframes?

> `readonly` `optional` **maxNestedIframes**: `2` \| `1` \| `3` \| `4` \| `5` \| `6` \| `7` \| `8` \| `9` \| `10` \| `11` \| `12` \| `13` \| `14` \| `15` \| `16` \| `17` \| `18`

Prebid.js will loop upward through nested iframes to find the top-most referrer. This setting limits how many
iterations it will attempt before giving up and not setting referrer.

#### Example

```js
pbjs.setConfig({
  maxNestedIframes: 5   // default is 10
);
```

#### Default

`10`

***

### maxRequestsPerOrigin?

> `readonly` `optional` **maxRequestsPerOrigin**: `2` \| `1` \| `3` \| `4` \| `5` \| `6` \| `7` \| `8` \| `9` \| `10` \| `11` \| `12` \| `13` \| `14` \| `15` \| `16` \| `17` \| `18`

Since browsers have a limit of how many requests they will allow to a specific domain before they block,
Prebid.js will queue auctions that would cause requests to a specific origin to exceed that limit.
The limit is different for each browser. Prebid.js defaults to a max of *4* requests per origin.

#### Examples

`6` requests can impact performance negatively for users with poor internet connections.
```js
pbjs.setConfig({ maxRequestsPerOrigin: 6 });
```

```js
pbjs.setConfig({ maxRequestsPerOrigin: 1 });
```

***

### mediaTypePriceGranularity?

> `readonly` `optional` **mediaTypePriceGranularity**: [`IMediaTypePriceGranularityConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/priceGranularity/interfaces/IMediaTypePriceGranularityConfig.md)

The default Prebid price granularities cap out at $20, which isn't always convenient for video ads, which can
command more than $20. One solution is to just set up a custom price granularity as described above. Another approach is mediaTypePriceGranularity config that may be set to define granularities for each of five media types: banner, video, video-instream, video-outstream, and native. e.g.

***

### ortb2?

> `readonly` `optional` **ortb2**: [`PrebidFirstPartyData`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/firstpartydata/interfaces/PrebidFirstPartyData.md)

Publishers supply First Party Data (FPD) by specifying attributes as configuration.

Note that supplying first party *user* data may require special consent in certain regions.
Prebid.js does *not* police the passing of user data as part of its GDPR or CCPA modules.

#### See

 - https://docs.prebid.org/dev-docs/publisher-api-reference/setConfig.html#setConfig-fpd
 - https://docs.prebid.org/features/firstPartyData.html

***

### pageUrl?

> `readonly` `optional` **pageUrl**: `string`

Override the Prebid.js page referrer for some bidders.

#### Example

```js
pbjs.setConfig({ pageUrl: "https://example.com/index.html" })
```

***

### priceGranularity?

> `readonly` `optional` **priceGranularity**: [`PriceGranularityConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/priceGranularity/type-aliases/PriceGranularityConfig.md)

This configuration defines the price bucket granularity setting that will be used for the hb_pb keyword.

***

### ~~publisherDomain?~~

> `readonly` `optional` **publisherDomain**: `string`

Set the publisher's domain where Prebid is running, for cross-domain iframe communication

#### Deprecated

This API is deprecated. Please use ‘pageUrl’ instead.

***

### realTimeData?

> `readonly` `optional` **realTimeData**: [`IRealTimeDataConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/realtimedata/interfaces/IRealTimeDataConfig.md)

#### See

https://docs.prebid.org/dev-docs/publisher-api-reference/setConfig.html#setConfig-realTimeData

***

### rubicon?

> `readonly` `optional` **rubicon**: `object`

Global Rubicon property

#### singleRequest

> `readonly` **singleRequest**: `boolean`

Enable the single request mode, which will send all bids in one request.

Available since prebid 1.12.0

#### Inherited from

`IRubiconConfig.rubicon`

***

### s2sConfig?

> `readonly` `optional` **s2sConfig**: [`S2SConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/server/type-aliases/S2SConfig.md) \| readonly [`S2SConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/server/type-aliases/S2SConfig.md)[]

#### See

https://docs.prebid.org/dev-docs/publisher-api-reference.html#setConfig-Server-to-Server

***

### schain?

> `readonly` `optional` **schain**: [`ISupplyChainConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/schain/interfaces/ISupplyChainConfig.md)

## Supply Chain Object Module Config

#### See

https://docs.prebid.org/dev-docs/modules/schain.html

***

### targetingControls?

> `readonly` `optional` **targetingControls**: [`ITargetingControls`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/targetingcontrols/interfaces/ITargetingControls.md)

The `targetingControls` object passed to pbjs.setConfig provides some options to influence how an auction's
targeting keys are generated and managed.

***

### timeoutBuffer?

> `readonly` `optional` **timeoutBuffer**: `number`

Prebid core adds a timeout buffer to extend the time that bidders have to return a bid after the auction closes.
This buffer is used to offset the “time slippage” of the setTimeout behavior in browsers. Prebid.js sets the
default value to *400ms*.

You can change this value by setting `timeoutBuffer` to the amount of time you want to use. The following example
sets the buffer to 300ms.

```js
pbjs.setConfig({ timeoutBuffer: 300 });
```

#### Default

`400` ms

***

### useBidCache?

> `readonly` `optional` **useBidCache**: `boolean`

Prebid.js currently allows for caching and reusing bids in  [a very narrowly defined scope](https://docs.prebid.org/dev-docs/faq.html#does-prebidjs-cache-bids).

However, if you’d like, you can disable this feature and prevent Prebid.js from using anything but the latest bids for a given auction.

#### See

https://docs.prebid.org/dev-docs/faq.html#does-prebidjs-cache-bids

#### Default

```ts
false
```

***

### userSync?

> `readonly` `optional` **userSync**: [`IUserSyncConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/userSync/interfaces/IUserSyncConfig.md)

#### See

 - userSync.IUserSyncConfig
 - https://prebid.org/dev-docs/publisher-api-reference.html#setConfig-Configure-User-Syncing
