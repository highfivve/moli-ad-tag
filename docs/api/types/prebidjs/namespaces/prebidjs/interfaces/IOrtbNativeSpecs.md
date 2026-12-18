# Interface: IOrtbNativeSpecs

> > `readonly` **assets**: [`NativeAssetOrtb`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/type-aliases/NativeAssetOrtb.md)[]

## Properties

### assets

Components of the ad that will assembled using the template. An asset must have an id, used for matching the request with the response.
Each asset should additionally have one of the following properties (but may only contain one): title, img, data

#### See

https://docs.prebid.org/prebid/native-implementation.html#31-prebidjs-and-the-ortb-asset-fields

***

### eventtrackers?

> `readonly` `optional` **eventtrackers**: [`INativeEventtrackers`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/INativeEventtrackers.md)[]

Specifies the types of events the bidder can request to be tracked in the bid response, and which types of tracking
are available for each event type, and is included as an array in the request.

#### See

https://www.iab.com/wp-content/uploads/2018/03/OpenRTB-Native-Ads-Specification-Final-1.2.pdf

***

### plcmttype?

> `readonly` `optional` **plcmttype**: `number`

Specifies the design/format/layout of the ad unit being offered. Currently, there's only 1 to 4 specified but
exchanges can define their own IDs, so we don't make the type too specific.

#### See

7.3 in https://www.iab.com/wp-content/uploads/2018/03/OpenRTB-Native-Ads-Specification-Final-1.2.pdf

***

### privacy?

> `readonly` `optional` **privacy**: `0` \| `1`

Set  to  1  when  the  native  ad supports  buyer-specific  privacy notice.

#### See

https://www.iab.com/wp-content/uploads/2018/03/OpenRTB-Native-Ads-Specification-Final-1.2.pdf

***

### ver?

> `readonly` `optional` **ver**: `string`

Version of the Native Markup version in use.
Defaults to '1.2'

#### See

https://www.iab.com/wp-content/uploads/2018/03/OpenRTB-Native-Ads-Specification-Final-1.2.pdf
