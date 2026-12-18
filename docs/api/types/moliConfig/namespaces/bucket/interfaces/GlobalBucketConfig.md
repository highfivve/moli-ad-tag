# Interface: GlobalBucketConfig

> General settings for ad slot loading in buckets.

## Bucket config

## Bucket use cases

There are several use cases

### Bidder performance

There are bidders (e.g. IndexExchange, Yieldlab) that have a better performance if a single request contains
only a small amount of placement ids. Buckets allow the publisher to group ad slots together and run in a
separate auction.

### Above and below the fold

It's possible to bucket ad slots with higher priority.
NOTE: there's no feature for delay or prioritization yet!

## Properties

### bucket?

> `readonly` `optional` **bucket**: [`BucketConfigMap`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/bucket/type-aliases/BucketConfigMap.md)

to customize the timeout per bucket, which overrides the Prebid's/A9 timeout.

***

### enabled

> `readonly` **enabled**: `boolean`

if set to true, ad slots will be loaded in buckets as specified in the
ad slot configuration.

Default: false
