# Type Alias: PrebidBidsBackHandler()

> > **PrebidBidsBackHandler**: (`context`, `bidResponses`, `slotDefinitions`) => `void`

## Prebid BidsBackHandler

This callback can be registered by modules to react on the prebid bids back event.
It contains additional information from the ad pipeline run.

## Parameters

• **context**: `AdPipelineContext`

• **bidResponses**: [`IBidResponsesMap`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IBidResponsesMap.md)

• **slotDefinitions**: [`SlotDefinition`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliRuntime/namespaces/MoliRuntime/interfaces/SlotDefinition.md)\<[`AdSlot`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/interfaces/AdSlot.md)\>[]

## Returns

`void`
