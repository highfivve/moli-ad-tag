# Interface: IIntentIqExternalWinData

> Payload of `window.intentIqAnalyticsAdapter_<partner>.reportExternalWin`. Only the fields
> the `intentiq` module sends for a prebid win are typed.

## See

 - https://github.com/prebid/Prebid.js/blob/master/modules/intentIqAnalyticsAdapter.ts
 - https://github.com/prebid/Prebid.js/blob/master/modules/intentIqAnalyticsAdapter.md

## Properties

### adType?

> `readonly` `optional` **adType**: `string`

***

### bidderCode

> `readonly` **bidderCode**: `string`

***

### biddingPlatformId

> `readonly` **biddingPlatformId**: `1` \| `2` \| `3` \| `4`

Platform that rendered the impression: 1 = Prebid, 2 = Amazon, 3 = Google,
4 = Open RTB / local Prebid server.

***

### cpm

> `readonly` **cpm**: `number`

***

### currency

> `readonly` **currency**: `string`

***

### originalCpm?

> `readonly` `optional` **originalCpm**: `number`

***

### originalCurrency?

> `readonly` `optional` **originalCurrency**: `string`

***

### placementId?

> `readonly` `optional` **placementId**: `string`

Unique identifier of the ad unit that showed the ad.

***

### prebidAuctionId?

> `readonly` `optional` **prebidAuctionId**: `string`

***

### status?

> `readonly` `optional` **status**: `string`
