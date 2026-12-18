# Interface: IAdUnit

> The ad unit object is where you configure what kinds of ads you will show in a given ad slot on your page, including:

## Ad unit / ad unit object

- Allowed sizes
- Allowed media types (e.g., banner, native, and/or video)

It's also where you will configure bidders, e.g.:

- Which bidders are allowed to bid for that ad slot
- What information is passed to those bidders via their parameters

Relates directly to the `Moli.IAdSlot`.

## See

https://prebid.org/dev-docs/adunit-reference.html

## Extended by

- [`BeforeRequestBidsAdUnitInfo`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/event/interfaces/BeforeRequestBidsAdUnitInfo.md)

## Properties

### bids

> `readonly` **bids**: [`IBid`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/type-aliases/IBid.md)[]

An array of bid objects.

***

### code?

> `readonly` `optional` **code**: `string`

A unique identifier that you create and assign to this ad unit. This identifier will be used to set
query string targeting on the ad. If you're using GPT, we recommend setting this to the slot element ID.

Moli allows to omit the `code` and will use the `domId` of the slot

***

### floors?

> `readonly` `optional` **floors**: [`IFloorsData`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/floors/interfaces/IFloorsData.md)

Floors configuration over prebid priceFloor module.

***

### mediaTypes

> `readonly` **mediaTypes**: [`IMediaTypes`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IMediaTypes.md)

Defines one or multiple media types the ad unit supports.
Media Types can be "banner", "native" or "video

***

### ortb2Imp?

> `readonly` `optional` **ortb2Imp**: [`IOrtb2Imp`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IOrtb2Imp.md)

Configure additional information per ad unit that should be sent along
with a prebid server auction call.

***

### pubstack?

> `readonly` `optional` **pubstack**: [`IPubstackConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IPubstackConfig.md)

This is an optional configuration for publishers that have a pubstack.io integration.

#### See

 - https://pubstack.io/
 - https://pubstack.freshdesk.com/support/solutions/articles/48000965600-how-to-implement-google-adx-
 - https://pubstack.freshdesk.com/support/solutions/articles/48000965702-how-to-custom-ad-unit-name-

***

### renderer?

> `readonly` `optional` **renderer**: [`IRenderer`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IRenderer.md)

The renderer associated to the ad-unit. Only for mediaType = video.
