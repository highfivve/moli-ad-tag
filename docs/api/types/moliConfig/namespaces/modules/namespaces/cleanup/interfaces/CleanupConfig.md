# Interface: CleanupConfig

> > `readonly` `optional` **bidder**: [`BidderCode`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/type-aliases/BidderCode.md)

## Properties

### bidder?

The bidder that offers the special format.

Optional - if omitted, cleanup always runs and skips the "did this bidder win the last
auction on this slot" gate. Use this for formats not served through a prebid bidder, e.g.
a GAM-only out-of-page slot cleaned up via [GamSlotDeletionMethod](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/cleanup/interfaces/GamSlotDeletionMethod.md).

***

### deleteMethod

> `readonly` **deleteMethod**: [`CSSDeletionMethod`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/cleanup/interfaces/CSSDeletionMethod.md) \| [`JSDeletionMethod`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/cleanup/interfaces/JSDeletionMethod.md) \| [`GamSlotDeletionMethod`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/cleanup/interfaces/GamSlotDeletionMethod.md)

The method how the special format should be cleaned up.

***

### domId

> `readonly` **domId**: `string`

The domId of the slot on which the special format runs.
