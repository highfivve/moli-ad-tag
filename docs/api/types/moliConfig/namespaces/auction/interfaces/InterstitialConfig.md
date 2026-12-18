# Interface: InterstitialConfig

> The global auction context can add additional behaviour to the interstitial ad format through
> this extension.

## Interstitial Config

Note that this does not replace, but extend the frequency capping feature. While the frequency
capping is used to limit the overall number of interstitials displayed to a user, this
configuration is used to control the order and types of channels and interstitial may be requested.

## Properties

### adUnitPath

> `readonly` **adUnitPath**: `string`

The ad unit path for the interstitial ad slot.
This is used to identify the interstitial ad slot in the ad server.

***

### domId

> `readonly` **domId**: `string`

The DOM ID of the interstitial ad slot.

The Google Web Interstitials use a dynamic DOM ID that is generated at runtime, but all
other integrations require a DOM ID to properly perform an auction.

***

### enabled

> `readonly` **enabled**: `boolean`

***

### priority

> `readonly` **priority**: [`InterstitialChannel`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/auction/type-aliases/InterstitialChannel.md)[]

The channels that are allowed to be used for the interstitial ad format and in which order
they should be requested.

Duplicate channels are not allowed. After the first appearance of a channel, all subsequent
appearances are ignored.

If the priority is empty, the interstitial ad format will not be requested at all.

***

### ttlStorage?

> `readonly` `optional` **ttlStorage**: `number`

Time-to-live in milliseconds for the interstitial state stored in local storage.

This value can influence the priority of the interstitial ad format as a channel might get
more share of ad requests if the interstitial state is not cleared frequently or cleared too
frequently.

#### Default

```ts
is 30 minutes
```
