# Type Alias: GptTargetingMapping

> > **GptTargetingMapping**: `object`

## Type declaration

### cat?

> `readonly` `optional` **cat**: `string`

The `key` in the targeting map that contains the `cat` values.

The targeting values should be an array of IAB content categories of the site.

### iabV2?

> `readonly` `optional` **iabV2**: `string`

The `key` in the targeting map that contains the `iabV2` segment values.

The targeting values should be an array of IABV2 content category ids that describe the current page or view of
the site. if not defined, we'll not set the data object.

### iabV3?

> `readonly` `optional` **iabV3**: `string`

The `key` in the targeting map that contains the `iabV3` segment values.

The targeting values should be an array of IABV3 content category ids that describe the current page or view of
the site. if not defined, we'll not set the data object.

### pageCat?

> `readonly` `optional` **pageCat**: `string`

The `key` in the targeting map that contains the `pageCat` values.

The targeting values should be an array of IAB content categories that describe the current page or view of
the site. If not defined, or if no key-value is set for this key on the current page, `cat` will be used as
a fallback.

### sectionCat?

> `readonly` `optional` **sectionCat**: `string`

The `key` in the targeting map that contains the `sectionCat` values.

The targeting values should be an array of IAB content categories that describe the current section of the site.
If not defined, or if no key-value is set for this key on the current page, `cat` will be used as a fallback.
