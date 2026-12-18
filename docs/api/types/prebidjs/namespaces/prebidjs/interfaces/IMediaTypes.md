# Interface: IMediaTypes

> Defines one or multiple media types the ad unit supports.
> Media Types can be "banner", "native" or "video.

## See

 - https://prebid.org/dev-docs/show-multi-format-ads.html
 - https://prebid.org/dev-docs/publisher-api-reference.html#adUnit-multi-format

## Properties

### banner?

> `readonly` `optional` **banner**: [`IMediaTypeBanner`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IMediaTypeBanner.md)

optional. If no other properties are specified, this is the default.

#### See

https://prebid.org/dev-docs/publisher-api-reference.html#adUnit-banner

***

### native?

> `readonly` `optional` **native**: [`IMediaTypeNative`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IMediaTypeNative.md) \| [`IMediaTypeNativeOrtb`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IMediaTypeNativeOrtb.md)

Defines properties of a native ad.

#### See

 - http://prebid.org/dev-docs/show-native-ads.htm
 - http://prebid.org/adops/setting-up-prebid-native-in-dfp.html
 - http://prebid.org/dev-docs/examples/native-ad-example.html

***

### video?

> `readonly` `optional` **video**: [`IMediaTypeVideo`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IMediaTypeVideo.md)

Defines properties of a video ad.

#### See

https://prebid.org/dev-docs/publisher-api-reference.html#adUnit-video
