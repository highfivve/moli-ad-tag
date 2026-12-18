# Type Alias: StickyFooterAdConfig

> > **StickyFooterAdConfig**: `object`

## Type declaration

### desktopFloorAdDomId?

> `readonly` `optional` **desktopFloorAdDomId**: `string`

### disallowedAdvertiserIds

> `readonly` **disallowedAdvertiserIds**: `number`[]

Disable rendering the footer ad format for certain advertisers by specifying them here.
Most of the time you would use this for partners who ship their own special format or behaviour.

### enabled

> `readonly` **enabled**: `boolean`

### initiallyHidden?

> `readonly` `optional` **initiallyHidden**: `boolean`

Only applies to the mobile sticky ad. If true, the mobile sticky ad will remain hidden if initialized and only
set to `display: block` if an actual ad renders.

Default is `false`

### mobileStickyDomId?

> `readonly` `optional` **mobileStickyDomId**: `string`
