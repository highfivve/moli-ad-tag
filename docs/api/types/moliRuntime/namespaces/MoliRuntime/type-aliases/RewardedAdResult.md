# Type Alias: RewardedAdResult

> > **RewardedAdResult**: `object` \| `object` \| `object` \| `object`

The resolved value of a `moli.rewardedAd()` call. Every business outcome - including
failure to fill - resolves with one of these values. The promise only rejects on
unexpected technical exceptions, e.g. a crash in an underlying channel integration.

- `granted`: the user completed the rewarded ad and was granted the `payload`
- `canceled`: the user closed the rewarded ad before a reward was granted
- `empty`: no channel could fill the request or the feature is not configured
- `error`: the call could not be performed. See [[RewardedAdErrorReason]]
