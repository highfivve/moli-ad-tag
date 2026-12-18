# Interface: IAllowActivities

> Starting with version 7.52, Prebid.js introduced a centralized control mechanism for privacy-sensitive activities
> - such as accessing device storage or sharing data with partners.  These controls are intended to serve as
> building blocks for privacy protection mechanisms, allowing module developers or publishers to directly specify
> what should be permitted or avoided in any given regulatory environment.

## See

 - https://docs.prebid.org/dev-docs/activity-controls.html
 - https://docs.prebid.org/dev-docs/activity-controls.html#configuration

## Properties

### accessDevice?

> `readonly` `optional` **accessDevice**: [`IActivity`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/activitycontrols/interfaces/IActivity.md)\<`ACTIVITY_PARAM_STORAGE_TYPE`\>

A component wants to use device storage.

Effect when denied: Storage is disabled

***

### enrichEids?

> `readonly` `optional` **enrichEids**: [`IActivity`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/activitycontrols/interfaces/IActivity.md)\<`object`\>

A user ID or RTD submodule wants to add user IDs to outgoing requests

Effect when denied: User IDs are discarded

***

### enrichUfpd?

> `readonly` `optional` **enrichUfpd**: [`IActivity`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/activitycontrols/interfaces/IActivity.md)\<`object`\>

A Real-Time Data (RTD) submodule wants to add user first-party data to outgoing requests (`user.data` in ORTB)

Effect when denied: User FPD is discarded

***

### fetchBids?

> `readonly` `optional` **fetchBids**: [`IActivity`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/activitycontrols/interfaces/IActivity.md)\<`ACTIVITY_PARAM_S2S_NAME`\>

A bid adapter wants to participate in an auction

Effect when denied: Bidder is removed from the auction

***

### reportAnalytics?

> `readonly` `optional` **reportAnalytics**: [`IActivity`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/activitycontrols/interfaces/IActivity.md)\<`object`\>

An analytics adapter is being enabled through `pbjs.enableAnalytics`

Effect when denied: Adapter remains disabled

***

### syncUser?

> `readonly` `optional` **syncUser**: [`IActivity`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/activitycontrols/interfaces/IActivity.md)\<`ACTIVITY_PARAM_SYNC_TYPE` & `ACTIVITY_PARAM_SYNC_URL`\>

A bid adapter wants to fetch a [user sync](https://docs.prebid.org/dev-docs/publisher-api-reference/setConfig.html#setConfig-Configure-User-Syncing)

Effect when denied: User sync is skipped

***

### transmitEids?

> `readonly` `optional` **transmitEids**: [`IActivity`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/activitycontrols/interfaces/IActivity.md)\<`ACTIVITY_PARAM_S2S_NAME`\>

A bid adapter or RTD submodule wants to access and/or transmit user IDs to their endpoint.

Effect when denied: User IDs are hidden from the component

***

### transmitPreciseGeo?

> `readonly` `optional` **transmitPreciseGeo**: [`IActivity`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/activitycontrols/interfaces/IActivity.md)\<`ACTIVITY_PARAM_S2S_NAME`\>

A bid adapter or RTD submodule wants to access and/or transmit precise geolocation data to their endpoint.

Effect when denied: Component is allowed only 2-digit precision for latitude and longitude

***

### transmitTid?

> `readonly` `optional` **transmitTid**: [`IActivity`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/activitycontrols/interfaces/IActivity.md)\<`ACTIVITY_PARAM_S2S_NAME`\>

A bid adapter or RTD submodule wants to access and/or transmit globally unique transaction IDs to their endpoint.

Effect when denied: Transaction IDs are hidden from the component

***

### transmitUfpd?

> `readonly` `optional` **transmitUfpd**: [`IActivity`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/activitycontrols/interfaces/IActivity.md)\<`ACTIVITY_PARAM_S2S_NAME`\>

A bid adapter or RTD submodule wants to access and/or transmit user FPD to their endpoint.

Effect when denied: User FPD is hidden from the component
