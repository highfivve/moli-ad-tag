# Interface: BidderFrequencyConfigPacingInterval

> > `readonly` `optional` **events**: (`"bidRequested"` \| `"bidWon"`)[]

## Properties

### events?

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

***

### intervalInMs

> `readonly` **intervalInMs**: `number`

The interval in milliseconds in which the maximum impressions are allowed.
This is used to pace the bid requests for a specific bidder.

***

### maxImpressions

> `readonly` **maxImpressions**: `number`

maximum number of impressions that are allowed in the defined interval for the configured bidder
