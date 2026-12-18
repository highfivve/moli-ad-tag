# Interface: RewardPayload

> Describes what the user is granted when a rewarded ad has been completed.

The `gam` channel supplies this dynamically via the `rewardedSlotGranted` event. The
`welect` channel has no such event, so its payload is a static value fixed in the
channel configuration. Either way, the publisher always receives the same payload shape.

## Properties

### amount

> `readonly` **amount**: `number`

the number of items included in the reward

***

### type

> `readonly` **type**: `string`

the type of item included in the reward (e.g. "coin")
