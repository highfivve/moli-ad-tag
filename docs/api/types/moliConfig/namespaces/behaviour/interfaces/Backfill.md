# Interface: Backfill

> This loading behaviour describes slots that are loaded through a backfill integration.
> A backfill slot is never loaded by default and needs to be refreshed manually along with the backfill option set.
> This is neccessary to differentiate between slots that are loaded manually and slots that are loaded through a backfill integration.

## Extends

- [`ISlotLoading`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/behaviour/interfaces/ISlotLoading.md)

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

#### Inherited from

[`ISlotLoading`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/behaviour/interfaces/ISlotLoading.md).[`bucket`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/behaviour/interfaces/ISlotLoading.md#bucket)

***

### loaded

> `readonly` **loaded**: `"backfill"`

#### Overrides

[`ISlotLoading`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/behaviour/interfaces/ISlotLoading.md).[`loaded`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/behaviour/interfaces/ISlotLoading.md#loaded)
