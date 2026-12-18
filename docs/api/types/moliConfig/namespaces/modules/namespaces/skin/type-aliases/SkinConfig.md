# Type Alias: SkinConfig

> > **SkinConfig**: `object`

## Type declaration

### blockedAdSlotDomIds

> `readonly` **blockedAdSlotDomIds**: `string`[]

dom ids of the ad slots that should not be requested when a just premium
skin appears in the bid responses.

Depending on the wallpaperAdSlot these are usually skyscrapers left and right
and if there's a specific wallpaper ad slot the header as well.

### destroySkinSlot?

> `readonly` `optional` **destroySkinSlot**: `boolean`

If set to true the ad slot that would load the skin is being destroyed.
This is useful only for ad slots that serve as a special "skin ad slot"
and have otherwise no other function.

#### Default

```ts
false
```

### enableCpmComparison

> `readonly` **enableCpmComparison**: `boolean`

If the skin cpm comparison should be active, i.e. not only logging, but also preventing a skin render
if the other slots have a higher combined cpm.

### formatFilter

> `readonly` **formatFilter**: [`FormatFilter`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/skin/type-aliases/FormatFilter.md)[]

A list of filters. If one of the filter applies then this
configuration will be executed.

### hideBlockedSlots

> `readonly` **hideBlockedSlots**: `boolean`

if true, the blocked ad slots will be set to display: none

### hideBlockedSlotsSelector?

> `optional` **hideBlockedSlotsSelector**: `string`

Selector for an (additional) ad slot container that should be set to display: none

e.g. mobile-sticky ads have another container wrapped around the ad slot container itself which can be hidden like this:
hideBlockedSlotsSelector: '[data-ref="sticky-ad"]'

### hideSkinAdSlot

> `readonly` **hideSkinAdSlot**: `boolean`

if true, the ad slot will be set to display none

### skinAdSlotDomId

> `readonly` **skinAdSlotDomId**: `string`

This is usually the dom id of the header ad slot.

Some setups may have an ad slot only for the just premium skin.
This is the case if there are direct campaign formats for wallpapers
that require a DFP road block.

### targeting?

> `readonly` `optional` **targeting**: `object`

If set, the ad tag will add a page level targeting key value pair that can be used to
react if a skin configuration was applied or not

The key value pair will only be added if a skin was detected and requested. You should
always

### targeting.key

> `readonly` **key**: `string`

Will be set at the page level and can be used to check if a skin was applied.

### targeting.value?

> `readonly` `optional` **value**: `string`

The value that is set if a skin was detected and requested.

#### Default

```ts
is '1'
```
