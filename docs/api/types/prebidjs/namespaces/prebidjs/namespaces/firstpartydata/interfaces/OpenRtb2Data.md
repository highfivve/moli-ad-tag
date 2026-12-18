# Interface: OpenRtb2Data

> Data segment that allows additional data about the related object (e.g. content).

## Properties

### ext?

> `optional` **ext**: `any`

Placeholder for exchange-specific extensions to OpenRTB.

***

### id?

> `optional` **id**: `string`

Exchange-specific ID for the data provider.

***

### name

> **name**: `string`

Exchange-specific name for the data provider.

***

### segment

> **segment**: [`OpenRtb2Segment`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/firstpartydata/interfaces/OpenRtb2Segment.md)[]

Array of OpenRtb2Segment objects that contain the actual data values.
