# Interface: SetBidderConfig

> Configuration object for `pbjs.setBidderConfig` calls.

## Prebid setBidderConfig docs

This function is similar to setConfig, but is designed to support certain bidder-specific
scenarios.

Configuration provided through the setConfig function is globally available to all bidder
adapters. This makes sense because most of these settings are global in nature. However,
there are use cases where different bidders require different data, or where certain parameters
apply only to a given bidder. Use setBidderConfig when you need to support these cases.

## See

https://docs.prebid.org/dev-docs/publisher-api-reference/setBidderConfig.html

## Properties

### merge?

> `readonly` `optional` **merge**: `boolean`

Note if you would like to add to existing config you can pass true for the optional second
mergeFlag argument like setBidderConfig(options, true).

If not passed, this argument defaults to false and setBidderConfig replaces all values for specified bidders.

***

### options

> `readonly` **options**: [`IBidderConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidderConfig.md)

The configuration object that will be passed to `pbjs.setBidderConfig`.
