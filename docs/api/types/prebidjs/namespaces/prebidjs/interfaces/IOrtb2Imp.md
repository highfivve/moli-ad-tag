# Interface: IOrtb2Imp

> Values passed by prebid during a prebid server auction call.

## See

 - https://github.com/prebid/Prebid.js/pull/6494
 - https://github.com/prebid/Prebid.js/issues/6528

## Properties

### ext?

> `readonly` `optional` **ext**: `object`

#### data?

> `readonly` `optional` **data**: `any`

#### gpid?

> `readonly` `optional` **gpid**: `string`

#### prebid?

> `readonly` `optional` **prebid**: [`IOrtb2ImpPrebid`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IOrtb2ImpPrebid.md)

custom prebid extensions

***

### instl?

> `readonly` `optional` **instl**: `0` \| `1`

1 = the ad is interstitial or full screen, 0 = not interstitial.

#### Default

```ts
0
```
