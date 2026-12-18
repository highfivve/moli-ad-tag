# Interface: OpenRtb2Producer

> This object describes the content producer of the content within the site - the entity that
> created or published it, which is not necessarily the publisher serving the ad.

OpenRTB 2.6, section 3.2.17.

## See

https://iabtechlab.com/wp-content/uploads/2022/04/OpenRTB-2-6_FINAL.pdf

## Properties

### cat?

> `optional` **cat**: `string`[]

Array of IAB content categories that describe the content producer.

***

### domain?

> `optional` **domain**: `string`

Highest level domain of the content producer (e.g., "producer.com").

***

### ext?

> `optional` **ext**: `any`

Placeholder for exchange-specific extensions to OpenRTB.

***

### id?

> `optional` **id**: `string`

Content producer or originator ID. Useful if content is syndicated and may be posted on a
site using embed tags.

***

### name?

> `optional` **name**: `string`

Content producer or originator name (e.g., "Warner Bros", or - for user generated content -
the name of the user who created it).
