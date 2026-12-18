# Interface: OpenRtb2Site

> > `optional` **cat**: `string`[]

## Properties

### cat?

Array of IAB content categories of the site.

***

### content?

> `optional` **content**: [`OpenRtb2Content`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/firstpartydata/interfaces/OpenRtb2Content.md)

Details about the Content (Section 3.2.16) within the site.

***

### ext?

> `optional` **ext**: `any`

Placeholder for exchange-specific extensions to OpenRTB

#### See

 - https://docs.prebid.org/features/firstPartyData.html#supplying-bidder-specific-data
 - https://adagioio.notion.site/Prebid-9-Adagio-required-updates-compatible-from-Prebid-9-5-f62d02d67d604e0187a800afefadb29d

***

### keywords?

> `optional` **keywords**: `string`

Comma separated list of keywords about the site.

***

### mobile?

> `optional` **mobile**: `0` \| `1`

Indicates if the site has been programmed to optimize layout when viewed on mobile devices, where 0 = no, 1 = yes.

***

### page?

> `optional` **page**: `string`

URL of the page where the impression will be shown.

***

### pagecat?

> `optional` **pagecat**: `string`[]

Array of IAB content categories that describe the current page or view of the site.

***

### privacypolicy?

> `optional` **privacypolicy**: `0` \| `1`

Indicates if the site has a privacy policy, where 0 = no, 1 = yes.

***

### publisher?

> `optional` **publisher**: [`OpenRtb2Publisher`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/firstpartydata/interfaces/OpenRtb2Publisher.md)

***

### sectioncat?

> `optional` **sectioncat**: `string`[]

Array of IAB content categories that describe the current section of the site.
