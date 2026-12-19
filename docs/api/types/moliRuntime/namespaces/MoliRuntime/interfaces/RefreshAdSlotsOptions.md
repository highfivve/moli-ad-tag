# Interface: RefreshAdSlotsOptions

> You can override the default refreshing behaviour with this object. The ad tag has some default behaviours that
> try to prevent fraudulent or unwanted behaviour. This object allows you to override those behaviours.

## Refresh Ad Slot Options

1. Refreshing eager slots
2. Refreshing backfill slots

## Properties

### delay?

> `readonly` `optional` **delay**: `object`

If set to true, the ad slot will be refreshed after `moli.triggerDelay` is called.

#### timeoutMs?

> `readonly` `optional` **timeoutMs**: `number`

The delay in milliseconds after which the ad pipeline run will be rejected to avoid
memory leaks and unwanted behaviour.

If not set the default is 5 minutes (300000 ms).

***

### loaded?

> `readonly` `optional` **loaded**: `"eager"` \| `"manual"` \| `"backfill"`

By default, only ad slots with loading behaviour `manual` are refreshed. You can override this behaviour by
specifying the loading behaviour here. This serves two uses cases

1. Refreshing `eager` slots. This is useful if you have a eager slot, but it may be refreshed later by a user actions,
   e.g. a filter selection
2. Refreshing `backfill` slots. Those slots are never refreshed by default, but you can force a refresh with this option.

#### Default

`'manual'`

***

### sizesOverride?

> `readonly` `optional` **sizesOverride**: [`SlotSize`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/googleAdManager/type-aliases/SlotSize.md)[]

Ability to override the sizes of the ad slot for this single refresh call.

The common use case is to reduce the sizes if the ad slot is automatically reloaded to all sizes
that are smaller than the last winning size to avoid any layout shifts (CLS).

Note that only sizes can be used that are covered by a size configuration. Sizes that don't match any size config,
will be filtered out and may lead to the ad slot not being refreshed.

***

### targeting?

> `readonly` `optional` **targeting**: `Readonly`\<`Record`\<`string`, `string` \| `string`[]\>\>

Refresh Targeting: key-values sent to Google Ad Manager with this refresh call only.

The keys are set on the GAM ad slot for exactly the next ad request of each slot the call
refreshes. moli clears them again on the following refresh of the slot, unless that refresh
call sets them again. See `refreshAdSlot` for details and an example.

- Precedence per key: refresh call > slot config `gpt.targeting` > page `keyValues`.
- Google Ad Manager only. The keys are not sent to Prebid or Amazon TAM.
- Keys that moli manages itself win: the Prebid (`hb_*`) and Amazon TAM keys overwrite keys of the
  same name, the format key (`f`) is ignored.
