# Interface: AnchorConfig

> Configures one independent anchor waterfall instance - top, bottom-mobile, and
> bottom-desktop each get their own `AnchorConfig` and their own session-persisted priority
> state. Shaped like [InterstitialConfig](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/auction/interfaces/InterstitialConfig.md), but the rotation policy only shifts
> priority on an empty ad response (`gam`) or no bid (`c`) - the winning channel is kept
> as long as it keeps delivering. This differs from the interstitial waterfall, which
> rotates on every attempt to work around a GAM-hardwired frequency cap that anchor formats
> don't have.

## Anchor Config

## Properties

### adUnitPath

> `readonly` **adUnitPath**: `string`

The ad unit path for the anchor ad slot. May contain ad unit path variables.

***

### domId

> `readonly` **domId**: `string`

The DOM ID of the anchor ad slot.

***

### enabled

> `readonly` **enabled**: `boolean`

***

### priority

> `readonly` **priority**: [`AnchorChannel`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/auction/type-aliases/AnchorChannel.md)[]

The channels that are allowed to be used for this anchor ad and in which order they
should be requested.

Duplicate channels are not allowed. After the first appearance of a channel, all
subsequent appearances are ignored.

If the priority is empty, this anchor ad will not be requested at all.

***

### ttlStorage?

> `readonly` `optional` **ttlStorage**: `number`

Time-to-live in milliseconds for the anchor state stored in session storage.

#### Default

```ts
is 30 minutes
```
