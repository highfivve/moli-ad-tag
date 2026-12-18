# Interface: OpenRtb2Publisher

> This object describes the entity who directly supplies inventory to and is paid by the exchange. This may be a publisher, intermediary exchange, ad network, etc.

## Properties

### cat?

> `optional` **cat**: `string`[]

Array of IAB content categories that describe the publisher.

***

### domain?

> `optional` **domain**: `string`

Highest level domain of the seller (e.g., "seller.com").

***

### ext?

> `optional` **ext**: `any`

Placeholder for exchange-specific extensions to OpenRTB

***

### id?

> `optional` **id**: `string`

Exchange-specific seller ID. Every ID must map to only a single entity that is paid for
inventory transacted via that ID.
Corresponds to a `seller_id` of a seller in the exchange’s sellers.json file.

***

### name?

> `optional` **name**: `string`

Seller name (may be aliased at the seller's request).
