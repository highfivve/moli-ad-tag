# Interface: IImageAssetParams

> > `readonly` `optional` **h**: `number`

## Properties

### h?

Exact height of the image in pixels.
Either `h` or `hmin` should be transmitted.

#### See

https://www.iab.com/wp-content/uploads/2018/03/OpenRTB-Native-Ads-Specification-Final-1.2.pdf

***

### hmin?

> `readonly` `optional` **hmin**: `number`

Minimum requested height of the image in pixels (recommended!).
This option should be used for any rescaling of images by the client.
Either `h` or `hmin` should be transmitted.

#### See

https://www.iab.com/wp-content/uploads/2018/03/OpenRTB-Native-Ads-Specification-Final-1.2.pdf

***

### type?

> `readonly` `optional` **type**: `1` \| `3`

`type` can be either 1 (icon) or 3 (main image).

#### See

https://docs.prebid.org/prebid/native-implementation.html#312-image-asset

***

### w?

> `readonly` `optional` **w**: `number`

Exact width of	the	image	in pixels.
Either `w` or `wmin` should be transmitted.

#### See

https://www.iab.com/wp-content/uploads/2018/03/OpenRTB-Native-Ads-Specification-Final-1.2.pdf

***

### wmin?

> `readonly` `optional` **wmin**: `number`

Minimum requested width of the image in pixels (recommended!).
This option should be used for any rescaling of images by the client.
Either `w` or `wmin` should be transmitted.

#### See

https://www.iab.com/wp-content/uploads/2018/03/OpenRTB-Native-Ads-Specification-Final-1.2.pdf
