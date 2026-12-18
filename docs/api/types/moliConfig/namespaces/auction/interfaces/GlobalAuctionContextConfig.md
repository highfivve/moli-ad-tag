# Interface: GlobalAuctionContextConfig

> > `readonly` `optional` **adRequestThrottling**: [`Overridable`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/type-aliases/Overridable.md)\<[`AdRequestThrottlingConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/auction/interfaces/AdRequestThrottlingConfig.md)\>

## Properties

### adRequestThrottling?

Throttle ad requests for a slot to avoid flooding the ad server.
This is a general safeguard and should always be active. Mostly single page apps benefit from this, if a dev
misuses `React.useEffect` or similar implementations that constantly re-render and thus trigger ad requests.

***

### anchorBottomDesktop?

> `readonly` `optional` **anchorBottomDesktop**: [`Overridable`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/type-aliases/Overridable.md)\<[`AnchorConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/auction/interfaces/AnchorConfig.md)\>

Anchor waterfall for the bottom anchor position on desktop (`floorad`).
Independent priority state from `anchorBottomMobile` and `anchorTop`.

***

### anchorBottomMobile?

> `readonly` `optional` **anchorBottomMobile**: [`Overridable`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/type-aliases/Overridable.md)\<[`AnchorConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/auction/interfaces/AnchorConfig.md)\>

Anchor waterfall for the bottom anchor position on mobile (`mobile_stickyad`).
Independent priority state from `anchorBottomDesktop` and `anchorTop`.

***

### anchorTop?

> `readonly` `optional` **anchorTop**: [`Overridable`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/type-aliases/Overridable.md)\<[`AnchorConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/auction/interfaces/AnchorConfig.md)\>

Anchor waterfall for the top anchor position (header).
Independent priority state from `anchorBottomMobile` and `anchorBottomDesktop`.

***

### biddersDisabling?

> `readonly` `optional` **biddersDisabling**: [`Overridable`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/type-aliases/Overridable.md)\<[`BidderDisablingConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/auction/interfaces/BidderDisablingConfig.md)\>

Disable bidders that lack auction participation

***

### frequencyCap?

> `readonly` `optional` **frequencyCap**: [`Overridable`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/type-aliases/Overridable.md)\<[`FrequencyCappingConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/auction/interfaces/FrequencyCappingConfig.md)\>

Set frequency capping for a specific slot and bidder

***

### interstitial?

> `readonly` `optional` **interstitial**: [`Overridable`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/type-aliases/Overridable.md)\<[`InterstitialConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/auction/interfaces/InterstitialConfig.md)\>

Additional configuration options for the interstitial ad format.

- Set priorities which channel ( gam web interstitial or custom interstitial )
- Configure waterfall scenarios for the interstitial ad format "gam > custom" or "custom > gam"

***

### previousBidCpms?

> `readonly` `optional` **previousBidCpms**: [`Overridable`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/type-aliases/Overridable.md)\<[`PreviousBidCpmsConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/auction/interfaces/PreviousBidCpmsConfig.md)\>

Save previous prebid bid cpms on this position

***

### rewardedAd?

> `readonly` `optional` **rewardedAd**: [`Overridable`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/type-aliases/Overridable.md)\<[`RewardedAdConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/auction/interfaces/RewardedAdConfig.md)\>

Configuration for the `moli.rewardedAd()` runtime API.

- Set which channels (gam rewarded ads for web or welect) may serve a rewarded ad
- Configure waterfall scenarios for the rewarded ad format "gam > welect" or "welect > gam"

***

### trackWinningBidder?

> `readonly` `optional` **trackWinningBidder**: [`Overridable`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/type-aliases/Overridable.md)\<[`TrackWinningBidderConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/auction/interfaces/TrackWinningBidderConfig.md)\>

Enable tracking the latest winning bidder per ad unit from the prebid `bidWon` event.
