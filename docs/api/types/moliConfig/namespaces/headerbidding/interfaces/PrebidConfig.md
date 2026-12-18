# Interface: PrebidConfig

> > `readonly` `optional` **analyticAdapters**: [`ConfigurableAnalyticsAdapter`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/analytics/type-aliases/ConfigurableAnalyticsAdapter.md)[]

## Properties

### analyticAdapters?

optional list of analytic adapters that will be enabled through the `enableAnalytics` API.

Note: the configuration should contain no duplicate adapters as the ad tag will make no
      attempt to deduplicate.

Note: `iiqAnalytics` cannot be configured here. The `intentiq` module enables it itself with
      the same config object it gives the `intentIqId` userId submodule - see
      `modules.intentiq.IntentIqModuleConfig`.

#### See

 - https://docs.prebid.org/dev-docs/publisher-api-reference/enableAnalytics.html
 - https://docs.prebid.org/overview/analytics.html

***

### backupVideoRenderer?

> `readonly` `optional` **backupVideoRenderer**: `object`

Optional property to configure a video renderer for outstream video ads.
This is required for prebid server outstream to work.

#### url

> `readonly` **url**: `string`

The URL to the video renderer script.

***

### bidderConfigs?

> `readonly` `optional` **bidderConfigs**: [`SetBidderConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/headerbidding/interfaces/SetBidderConfig.md)[]

An optional list of configs that will be applied through `pbjs.setBidderConfig`.

This is useful for configuring bidder specific settings that are not part of the
`pbjs.setConfig` API or custom extensions that are not part of the prebid.js core, such as

- schain configuration
- bidder specific openrtb extensions

**Prebid setBidderConfig docs**

This function is similar to setConfig, but is designed to support certain bidder-specific
scenarios.

Configuration provided through the setConfig function is globally available to all bidder
adapters. This makes sense because most of these settings are global in nature. However,
there are use cases where different bidders require different data, or where certain parameters
apply only to a given bidder. Use setBidderConfig when you need to support these cases.

#### See

https://docs.prebid.org/dev-docs/publisher-api-reference/setBidderConfig.html

***

### bidderSettings?

> `readonly` `optional` **bidderSettings**: [`IBidderSettings`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/type-aliases/IBidderSettings.md)

optional bidder settings

***

### clearAllAuctions?

> `readonly` `optional` **clearAllAuctions**: `boolean`

If set to true, the prebid auction will be clear on every `requestAds` call.
This can be useful in single page applications where the ad slots are reused.

By default, this is false and the prebid auction will not be cleared.
Make sure if you enable this, to monitor the impact.

#### Default

```ts
false
```

***

### config

> `readonly` **config**: [`IPrebidJsConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IPrebidJsConfig.md)

https://prebid.org/dev-docs/publisher-api-reference.html#module_pbjs.setConfig

***

### distributionUrl?

> `readonly` `optional` **distributionUrl**: `string`

External prebid distribution url

***

### ephemeralAdUnits?

> `readonly` `optional` **ephemeralAdUnits**: `boolean`

if set to true the ad units will not be added via `pbjs.addAdUnits`, but created as ephemeral ad units each time
an auction is triggered.

#### Default

```ts
is false
```

***

### failsafeTimeout?

> `readonly` `optional` **failsafeTimeout**: `number`

A timeout in milliseconds for the prebid auction. If for whatever reason never calls the bidsBackHandler, this
timeout will be used to continue anyway to minimize the revenue impact.

Note that the max of the auction timeout or failsafeTimeout will be used to avoid misconfiguration.

The default is chosen to be 2000ms longer than the auction timeout to give the auction a chance to finish.
Usually auction timeouts range from 500ms to 3000ms, which makes 2000ms extra for a failsafe a fair guess.

#### Default

```ts
auction timeout + 2000ms
```

***

### schain

> `readonly` **schain**: `object`

prebid bidder supply chain configuration

#### nodes

> `readonly` **nodes**: [`BidderSupplyChainNode`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/headerbidding/type-aliases/BidderSupplyChainNode.md)[]

supply chain node for each bidder
