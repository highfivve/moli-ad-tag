# Interface: PositionFrequencyConfig

> > `readonly` **adUnitPath**: `string`

## Properties

### adUnitPath

references the ad slot that should be frequency capped.

The `domId` or `adUnitCode` doesn't work for all possible use cases, as the interstitial
and other out-of-page formats have an auto-generated domId at runtime by gpt.js

***

### conditions

> `readonly` **conditions**: [`PositionFrequencyConfigConditions`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/auction/interfaces/PositionFrequencyConfigConditions.md)

all list of conditions that need to be met before the ad slot can request ads.
