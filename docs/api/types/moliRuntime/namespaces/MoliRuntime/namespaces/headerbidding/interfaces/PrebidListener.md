# Interface: PrebidListener

> Object with additional listeners to customize the prebid behaviour.

## `preSetTargetingForGPTAsync` listener

Allow to react during the `bidsBackHandler` is being called and add
additional behaviour before the DFP key values have been set.

**Use case**

Special formats like the wallpaper/skin ad from just premium may require
removing other ad slots.

## Example

```typescript

const checkForGumGumWallpaper = (bidResponses: prebidjs.IBidResponseMap): boolean => {
  const wallpaperAdSlot = bidResponses['ad-wallpaper']; // select the ad slot by using the DOM ID
  // if available during this request
  if (wallpaperAdSlot) {
     return wallpaperAdSlot.bids.filter((bidResponse: prebidjs.BidResponse) => {
         return bidResponse.bidder == 'gumgum' && bidResponse.cpm > 0
     }).length !== 0;
  }
  return false;
}

const prebidListener = {
  preSetTargetingForGPTAsync: (bidResponses: prebidjs.IBidResponsesMap, timedOut: boolean, slotDefinitions: SlotDefinition<AdSlot>[]) => {
    if (this.checkForGumGumWallpaper(bidResponses)) {
      // finds the googletag.AdSlot and calls googletag.destroySlots([skyScraperSlot]);
      this.destroySkyscraperAdUnit(slotDefinitions);
    }
  }
}
```

## Properties

### preSetTargetingForGPTAsync()?

> `readonly` `optional` **preSetTargetingForGPTAsync**: (`bidResponses`, `timedOut`, `slotDefinitions`) => `void`

called in the `bidsBackHandler` before the dfp key-values are being set

#### Parameters

• **bidResponses**: [`IBidResponsesMap`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidResponsesMap.md)

• **timedOut**: `boolean`

• **slotDefinitions**: [`SlotDefinition`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliRuntime/namespaces/MoliRuntime/interfaces/SlotDefinition.md)\<[`AdSlot`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/interfaces/AdSlot.md)\>[]

#### Returns

`void`
