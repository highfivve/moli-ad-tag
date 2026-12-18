# Interface: ISlotLoading

> The ad slot loading behaviour is configurable to support various use cases.

## Slot Loading

## Eager

This is the most common use case. A slot is immediately requested and displayed.
There is no additional configuration necessary.

## See

[[EagerAdSlot]]

## Lazy

This delays the ad request until a certain `trigger` is called. Use cases for this setting:

1. Show an ad slot when a certain element is visible
2. Show an ad slot when a user performs a certain action (e.g. clicks a button)
3. Show an ad slot only under certain conditions (e.g. x number of elements available)

[DFP also offers a lazy loading feature](https://developers.google.com/doubleclick-gpt/reference#googletag.PubAdsService_enableLazyLoad), which
only covers the first use case.

## Extended by

- [`Eager`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/behaviour/interfaces/Eager.md)
- [`Manual`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/behaviour/interfaces/Manual.md)
- [`Infinite`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/behaviour/interfaces/Infinite.md)
- [`Backfill`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/behaviour/interfaces/Backfill.md)

## Properties

### bucket?

> `readonly` `optional` **bucket**: [`AdSlotBucket`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/bucket/type-aliases/AdSlotBucket.md)

Defines a bucket in which this slot should be loaded. This allows to publishers to configured a set of ad
slots that should run in a separate auction. This can have positive revenue impacts on some prebid partners
that bid poorly if too many placements are requested at once.

Even though this property is available on all loading behaviours only `eager` have an effect as these are loaded immediately.

All lazy slots are loaded in a separate auction anyway.

For slots with a `manual` loading behaviour it's the publishers responsibility to load those in the proper
buckets. The easiest way is to use the `moli.refreshBucket` API.

## Device specific buckets

Instead of a single bucket name, it's possible to configure different buckets for desktop and mobile.
This is especially useful for certain ad slots that always need to be requested together for roadblocking, such
as wallpaper/skin ads, interstitials, or other high-impact formats.

#### See

[[bucket.GlobalBucketConfig]]

***

### loaded

> `readonly` **loaded**: `"eager"` \| `"manual"` \| `"infinite"` \| `"backfill"`
