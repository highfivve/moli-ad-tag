# Type Alias: IRefreshInfiniteSlot

> > **IRefreshInfiniteSlot**: `object`

Models `refreshInifiniteAdSlot` calls before ads are being requested

## Type declaration

### artificialDomId

> `readonly` **artificialDomId**: `string`

the newly created domID by the infinite slot loading behaviour.
This ID can be used to reference the ad slot in the config in the
ad pipeline context config.

### idOfConfiguredSlot

> `readonly` **idOfConfiguredSlot**: `string`

the domID that references the slot configuration in the original
config.

### options?

> `readonly` `optional` **options**: [`RefreshInfiniteAdSlotOptions`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliRuntime/namespaces/MoliRuntime/interfaces/RefreshInfiniteAdSlotOptions.md)

optional options of the call
