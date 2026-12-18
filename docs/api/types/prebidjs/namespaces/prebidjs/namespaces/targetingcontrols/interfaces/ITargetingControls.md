# Interface: ITargetingControls

> https://docs.prebid.org/dev-docs/publisher-api-reference/setConfig.html#configure-targeting-controls

## See

## Properties

### addTargetingKeys?

> `readonly` `optional` **addTargetingKeys**: [`TargetingKeys`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/targetingcontrols/type-aliases/TargetingKeys.md)[]

Selects targeting keys to be supported in addition to the default ones

***

### allowSendAllBidsTargetingKeys?

> `readonly` `optional` **allowSendAllBidsTargetingKeys**: [`TargetingKeys`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/targetingcontrols/type-aliases/TargetingKeys.md)[]

Selects supported default targeting keys.

***

### allowTargetingKeys?

> `readonly` `optional` **allowTargetingKeys**: [`TargetingKeys`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/targetingcontrols/type-aliases/TargetingKeys.md)[]

Selects supported default targeting keys.

***

### alwaysIncludeDeals?

> `readonly` `optional` **alwaysIncludeDeals**: `boolean`

To make sure that deal bids are sent along with the winning bid in the `enableSendAllBids:false` scenario,
use the alwaysIncludeDeals flag that's part of targetingControls

***

### auctionKeyMaxChars?

> `readonly` `optional` **auctionKeyMaxChars**: `number`

Specifies the maximum number of characters the system can add to ad server targeting.
