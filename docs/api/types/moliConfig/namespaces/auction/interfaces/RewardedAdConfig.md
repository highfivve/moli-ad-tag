# Interface: RewardedAdConfig

> Configures the `moli.rewardedAd()` runtime API. Within a single `rewardedAd()` call, moli
> attempts each configured channel in `priority` order, falling through to the next channel
> immediately if the current one has no fill (rewarded ad waterfall). The call resolves once
> a channel grants the reward, the user cancels, or every channel is exhausted.

## Rewarded Ad Config

If the feature is disabled, `priority` is empty or a prioritized channel is missing its
configuration block, `rewardedAd()` resolves with `{ state: 'empty' }`.

## Example

```js
globalAuctionContext: {
  rewardedAd: {
    enabled: true,
    priority: ['gam', 'welect'],
    timeoutMs: 5000,
    gam: { adUnitPath: '/1234/publisher/rewarded' },
    welect: {
      bundleUrl: 'https://static.welect.de/p/bundles/example.js',
      payload: { amount: 1, type: 'article' }
    }
  }
}
```

## Properties

### enabled

> `readonly` **enabled**: `boolean`

***

### gam?

> `readonly` `optional` **gam**: [`RewardedAdGamConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/auction/interfaces/RewardedAdGamConfig.md)

Configuration for the `gam` channel. Required if `priority` contains `gam`.

***

### priority

> `readonly` **priority**: [`RewardedAdChannel`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/auction/type-aliases/RewardedAdChannel.md)[]

The channels that are allowed to serve a rewarded ad and the order in which they are
attempted within a single `rewardedAd()` call.

If the priority is empty, `rewardedAd()` resolves with `{ state: 'empty' }`.

***

### timeoutMs

> `readonly` **timeoutMs**: `number`

Per-channel attempt budget in milliseconds - not a total budget for the whole waterfall.

For the `gam` channel this is the time to wait for the `rewardedSlotReady` event before
the slot is destroyed and the attempt is treated as no-fill.

***

### welect?

> `readonly` `optional` **welect**: [`RewardedAdWelectConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/auction/interfaces/RewardedAdWelectConfig.md)

Configuration for the `welect` channel. Required if `priority` contains `welect`.
