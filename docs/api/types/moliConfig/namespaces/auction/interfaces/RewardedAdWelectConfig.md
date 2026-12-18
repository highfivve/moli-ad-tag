# Interface: RewardedAdWelectConfig

> Configuration for the `welect` rewarded ad channel (Welect Ad Chooser).

## Properties

### bundleUrl

> `readonly` **bundleUrl**: `string`

The partner specific Welect SDK bundle URL, e.g.
`https://static.welect.de/p/bundles/<a-bundle-id>.js`

***

### checkToken?

> `readonly` `optional` **checkToken**: `boolean`

If enabled, a valid existing Welect token short-circuits to `granted` with the
configured payload without showing an ad. This avoids re-annoying users that already
earned the reward in this session.

#### Default

```ts
true
```

***

### payload

> `readonly` **payload**: [`RewardPayload`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/auction/interfaces/RewardPayload.md)

The static reward payload returned on a successful Welect session. Welect does not
provide a dynamic payload, so this value is used for every `granted` result.
