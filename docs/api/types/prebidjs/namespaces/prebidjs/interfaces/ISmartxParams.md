# Interface: ISmartxParams

> Smartx (smartclip) bid parameters

## See

 - https://github.com/prebid/Prebid.js/blob/master/modules/smartxBidAdapter.js
 - Documentation https://docs.prebid.org/dev-docs/bidders/smartx.html

## Properties

### bidfloor?

> `readonly` `optional` **bidfloor**: `number`

Value of Bidfloor.
This is optional because this defaults to prebid.js's price floors module.

***

### bidfloorcur?

> `readonly` `optional` **bidfloorcur**: [`ICurrency`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/currency/type-aliases/ICurrency.md)

Used Currency. (e.g. EUR, USD etc.)
This is optional because this defaults to 'EUR'.

***

### context?

> `readonly` `optional` **context**: `string`

Token that describes which context to play: ‘instream’ or ‘outstream’

***

### max\_duration?

> `readonly` `optional` **max\_duration**: `number`

Maximum video ad duration in seconds

***

### mimes?

> `readonly` `optional` **mimes**: `string`[]

List of MIME types to allow in ad.

***

### min\_duration?

> `readonly` `optional` **min\_duration**: `number`

Minimum video ad duration in seconds

***

### outstream\_options?

> `readonly` `optional` **outstream\_options**: `object`

Object to set options on the smartx renderer. (Only required when setting mediaType.video.context = ‘outstream’)

#### desiredBitrate?

> `readonly` `optional` **desiredBitrate**: `number`

You can specify a target bitrate for the creative, higher values will increase video quality but will cost bandwidth. Value is given in kpbs. Default is 700

#### endingScreen?

> `readonly` `optional` **endingScreen**: `string`

By default the player will not close, but show the ending screen when an advertisement is complete (last frame of the ad and a replay button, if an advertisment comes with an endcard that will be shown). If set to false the player will collapse. Some VPAID creatives can cause issues with ending screen or replay behaviour. Default is true.

#### maxAdWidth?

> `readonly` `optional` **maxAdWidth**: `number`

The player will fill the whole width of the element it gets, to have it narrower a different maximum width can be defined in pixels. Default is 800.

#### minAdWidth?

> `readonly` `optional` **minAdWidth**: `number`

If the visible area is narrower than this size, no ad will be requested. The value is given in pixels. Default is 280.

#### skipOffset?

> `readonly` `optional` **skipOffset**: `number`

In order to enable skipping from the start set the delay to 0, to show the skip button after 5 seconds set it to 5. Setting a general skipOffset is discouraged. Note that linear creatives carrying a skipsoffet attribute will override the general player setting. By default the player does not set a general skipoffset, so a skip button will only be shown, if an ad has a specific skipoffset attached.

#### slot

> `readonly` **slot**: `string`

ID of element that video ad should be rendered into.

#### startOpen?

> `readonly` `optional` **startOpen**: `string`

Per default the player will start fully expanded, if a valid ad can be played. Setting this option to false will trigger an expand animation instead once the player comes into view. Default is true.

#### title?

> `readonly` `optional` **title**: `string`

The player can show a freely definable text, a macro [remainingTime] in this string will be replaced with the remaining play time of the ad in seconds.

#### visibilityThreshold?

> `readonly` `optional` **visibilityThreshold**: `number`

Defines the percentage of the player which has to be in the visible area to play and pause the advertisment. The default is 50.

***

### price\_floor?

> `readonly` `optional` **price\_floor**: `number`

Set the current channel price floor in real time.

***

### publisherId

> `readonly` **publisherId**: `string`

A unique PublisherID.

***

### secure?

> `readonly` `optional` **secure**: `boolean`

Boolean identifying whether the requests should be https or not (used to override the protocol if the page isn’t secure).

***

### siteId

> `readonly` **siteId**: `string`

A unique SiteID.

***

### tagId

> `readonly` **tagId**: `string`

A unique ID.
