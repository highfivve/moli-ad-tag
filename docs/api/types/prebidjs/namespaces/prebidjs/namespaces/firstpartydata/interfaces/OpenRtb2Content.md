# Interface: OpenRtb2Content

> Details about the content within the site - the article, video or, for user generated content,
> the post that the ad is shown next to.

OpenRTB 2.6, section 3.2.16.

## See

https://iabtechlab.com/wp-content/uploads/2022/04/OpenRTB-2-6_FINAL.pdf

## Properties

### data?

> `optional` **data**: [`OpenRtb2Data`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/firstpartydata/interfaces/OpenRtb2Data.md)[]

Additional content data. Each object represents a different data source.

***

### ext?

> `optional` **ext**: `any`

Placeholder for exchange-specific extensions to OpenRTB.

***

### keywords?

> `optional` **keywords**: `string`

Comma separated list of keywords describing the content.

***

### language?

> `optional` **language**: `string`

Content language using ISO-639-1-alpha-2.

***

### prodq?

> `optional` **prodq**: [`ContentQuality`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/firstpartydata/enumerations/ContentQuality.md)

Production quality of the content.

***

### producer?

> `optional` **producer**: [`OpenRtb2Producer`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/firstpartydata/interfaces/OpenRtb2Producer.md)

The producer of the content - for user generated content the author of the post.

***

### title?

> `optional` **title**: `string`

Content title (e.g., the headline of an article or the title of a question).

***

### url?

> `optional` **url**: `string`

URL of the content, for buy-side contextualization or review.

***

### userrating?

> `optional` **userrating**: `number`

User rating of the content (e.g., number of stars, likes, etc.).
