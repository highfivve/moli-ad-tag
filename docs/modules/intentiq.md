# intentiq

> IntentIQ is an identity resolution provider. This module configures the
> [`intentIqId` prebid userId submodule](https://docs.prebid.org/dev-docs/modules/userid-submodules/intentiq.html),
> enables the [`iiqAnalytics` analytics adapter](https://docs.prebid.org/dev-docs/analytics/intentiq.html)
> and optionally loads IntentIQ's alternative raw CDN tag script.

# [IntentIQ](https://www.intentiq.com/)

## Integration

In your `index.ts` import intentiq and register the module.

```js
import { createIntentIq } from '@highfivve/module-intentiq';
moli.registerModule(createIntentIq());
```

```json
{
  "intentiq": {
    "enabled": true,
    "partner": 123456,
    "gamParameterName": "intent_iq_group"
  }
}
```

## Prebid configuration

IntentIQ requires that the userId submodule and the analytics adapter are configured with the
**same** object - the analytics adapter reads the A/B group and first-party data the userId
submodule stored. So the module builds one `prebidjs.userSync.IIntentIqConfig` from the module
configuration plus values that are only known at runtime (`domainName`, `gamObjectReference`,
`region`) and passes that one object to both.

The module is the **only** writer of the `intentIqId` userSync entry, which it merges into the
prebid configuration with `pbjs.mergeConfig`, and the only writer of the `iiqAnalytics` adapter,
which it enables with `pbjs.enableAnalytics`. Neither is authored in `MoliConfig`.

With `refreshUserIds: true` the module calls `pbjs.refreshUserIds({ submoduleNames: ['intentIqId'] })`
right after the merge. In Prebid.js < 11.40.0 the userId module may already have initialized
between the core `setConfig` and this `mergeConfig` (they are separate `pbjs.que` commands), in
which case `intentIqId` would never be initialized for the page view. The refresh closes that gap
and is a no-op if init hasn't run yet. Prebid.js 11.40.0 fixed this race itself
(https://github.com/prebid/Prebid.js/pull/15691). highfivve-portal sets the flag based on the
Prebid.js version; the module only follows it.

## IntentIQ Bidders and Manual Win Report

highfivve-portal can restrict IntentIQ to a subset of bidders (highfivve-portal ADR 0041). It
then emits the **IntentIQ Bidders** as `bidders`:

```json
{
  "intentiq": {
    "enabled": true,
    "partner": 123456,
    "bidders": ["appnexus", "criteo", "pubmatic"]
  }
}
```

A non-empty `bidders` list turns on, with no other flag:

- `bidders` on the `intentIqId` userId entry, so only those bidders receive the IntentIQ EID
- `manualWinReportEnabled: true` on the shared config object, so the `iiqAnalytics` adapter
  stops reporting wins itself
- the **Manual Win Report**: one prebid `bidWon` listener per page (registered together with the
  analytics adapter, so not again on SPA navigations) calls
  `window.intentIqAnalyticsAdapter_<partner>.reportExternalWin(...)` for wins of the IntentIQ
  Bidders only. `biddingPlatformId` is always `1` (prebid), for server-side bids too. If the
  adapter's window variable is missing (no consent, or the adapter is not in the Prebid
  Distribution) the win is skipped with a debug log.

Without `bidders` (or with an empty list) every bidder gets the IntentIQ id and the adapter
reports every win itself.

## Functions

### createIntentIq()

> **createIntentIq**(): `IModule`

#### Returns

`IModule`
