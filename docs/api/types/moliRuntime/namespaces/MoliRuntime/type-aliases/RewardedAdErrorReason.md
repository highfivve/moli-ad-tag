# Type Alias: RewardedAdErrorReason

> > **RewardedAdErrorReason**: `"already-in-progress"` \| `"ad-tag-error"`

The reason a `rewardedAd()` call resolved with an `error` result.

- `already-in-progress`: another `rewardedAd()` call is still in flight. Only one rewarded
  ad can be requested at a time.
- `ad-tag-error`: the ad tag is in the `error` state, so no rewarded ad can be requested.
