# Interface: INativeDataAssetOrtb

> - [`INativeAssetOrtb`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/INativeAssetOrtb.md)

## Extends

## Properties

### data

> `readonly` **data**: [`IDataAssetParams`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IDataAssetParams.md)

Misc component like “sponsored by”, “rating”, likes”, or other fields that have been standardized in OpenRTB 1.2.
Based on the type (which stands for a specific field) bidders will respond with the appropriate data (check link for more info).

#### See

https://docs.prebid.org/prebid/native-implementation.html#313-data-asset

***

### id

> `readonly` **id**: `number`

Unique asset ID, assigned by exchange. Typically a counter for the	array.

#### See

https://www.iab.com/wp-content/uploads/2018/03/OpenRTB-Native-Ads-Specification-Final-1.2.pdf

#### Inherited from

[`INativeAssetOrtb`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/INativeAssetOrtb.md).[`id`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/INativeAssetOrtb.md#id)

***

### required?

> `readonly` `optional` **required**: `0` \| `1`

Set to 1 if asset is required. Defaults to 0.

#### See

https://www.iab.com/wp-content/uploads/2018/03/OpenRTB-Native-Ads-Specification-Final-1.2.pdf

#### Inherited from

[`INativeAssetOrtb`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/INativeAssetOrtb.md).[`required`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/INativeAssetOrtb.md#required)
