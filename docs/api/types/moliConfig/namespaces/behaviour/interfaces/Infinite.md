# Interface: Infinite

> The one infinite ad slot whose configuration will be copied if the `moli.refreshInfiniteAdSlot` API is triggered.

This is mainly the case in combination with the lazy-loading module which needs a CSS selector
to identify the ad slots that should be lazily loaded PLUS get an automatic sequential numbering.

Therefore, the `selector` configured here needs to be used in the lazy-loading module configuration. The module
looks for fitting HTML elements in the whole document of the browser window and refreshes them lazily using the
configuration of the 'infinite' slot.

Also, it manages the moli debugger's display of how many infinite slots with the given selector are rendered at the moment.

Valid examples (every CSS selector can be used):

```js
{
  loaded: 'infinite',
  selector: '.ad-infinite'
}
```
or

```js
{
  loaded: 'infinite',
  selector: '[data-js="ad-infinite"]'
}
````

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

> `readonly` **loaded**: `"infinite"`

#### Overrides

[`ISlotLoading`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/behaviour/interfaces/ISlotLoading.md).[`loaded`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/behaviour/interfaces/ISlotLoading.md#loaded)

***

### ~~selector?~~

> `readonly` `optional` **selector**: `string`

#### Deprecated

The selector is configured in the lazy loading module configuration.
