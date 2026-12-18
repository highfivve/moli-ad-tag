# Interface: ~~BidderFrequencyConfig~~

> in favor of BidderFrequencyCappingConfig

## Deprecated

## Properties

### ~~bidder~~

> `readonly` **bidder**: `string`

bidder that should receive the frequency capping

***

### ~~blockedForMs~~

> `readonly` **blockedForMs**: `number`

milliseconds until a bidder can become active again

***

### ~~domId~~

> `readonly` **domId**: `string`

domId of the slot that should receive the capping

***

### ~~events?~~

> `readonly` `optional` **events**: (`"bidRequested"` \| `"bidWon"`)[]

Optional list of events that should trigger the frequency capping.
The main use case is to reduce requests for high impact formats like wallpaper or interstitials.

The default is `['bidWon']` which means that the frequency capping is only triggered when a bid is won.
For an interstitial format (e.g. from visx) that should be optimized against the google web interstitial,
the `bidRequested` event should be added, so the user doesn't see two interstitial directly after each other.
This can happen if the first page view is a google web interstitial, because the visx interstitial was requested,
but no bid came back and the second page view display the google interstitial, while a visx interstitial is
requested directly after the google interstitial is closed.

#### Default

```ts
['bidWon']
```
