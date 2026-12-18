# Interface: ~~IAppNexusASTParams~~

> AppNexusAST bid parameters.

The type definition may not be complete as only the actually used (or tested)
fields are being modelled in this definition.

## See

https://prebid.org/dev-docs/bidders.html#appnexusAst

## Deprecated

Prebid deprecates the AppNexus adapter. Use [IMicrosoftAdsParams](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/type-aliases/IMicrosoftAdsParams.md) instead.

## Properties

### ~~allowSmallerSizes?~~

> `readonly` `optional` **allowSmallerSizes**: `boolean`

If true, ads smaller than the values in your ad unit's sizes array will be allowed to serve.
Defaults to false.

***

### ~~app?~~

> `readonly` `optional` **app**: [`IAppNexusASTApp`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IAppNexusASTApp.md)

AppNexus supports using prebid within a mobile app’s webview.
If you are interested in using an SDK, please see Prebid Mobile instead.

***

### ~~keywords?~~

> `readonly` `optional` **keywords**: [`IAppNexusASTKeyword`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IAppNexusASTKeyword.md) \| [`IAppNexusASTPrebidServerKeyword`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IAppNexusASTPrebidServerKeyword.md)[]

A set of key-value pairs applied to all ad slots on the page.
Mapped to query string segments for buy-side targeting.

**Example:**

```js
keywords: { genre: ['rock', 'pop'] }
```

for prebid server: keywords:
```js
[ { key: 'genre', value: ['rock', 'pop'] } ]
``

***

### ~~placementId~~

> `readonly` **placementId**: `string` \| `number`

The placement ID from AppNexus. You may identify a placement using the `invCode`
and `member` instead of a placement ID.

***

### ~~position?~~

> `readonly` `optional` **position**: `"above"` \| `"below"` \| `"unknown"`

Identify the placement as above or below the fold.
	Allowed values:
	- Unknown: unknown
	- Above the fold: above
	- Below the fold: below

***

### ~~reserve?~~

> `readonly` `optional` **reserve**: `number`

Sets a floor price for the bid that is returned.

***

### ~~supply\_type?~~

> `readonly` `optional` **supply\_type**: `"web"` \| `"mobile_web"` \| `"mobile_app"`

Indicates the type of supply for this placement. Possible values are web, mobile_web, mobile_app

***

### ~~use\_pmt\_rule?~~

> `readonly` `optional` **use\_pmt\_rule**: `boolean`

If true, Appnexus will return net price to Prebid.js after publisher payment rules have been applied.

***

### ~~video?~~

> `readonly` `optional` **video**: `object`

Optional configuration for video placements

#### ~~frameworks?~~

> `readonly` `optional` **frameworks**: (`0` \| `1` \| `2` \| `3` \| `4` \| `5`)[]

Array of integers listing API frameworks supported by the publisher.
 Allowed values:
   0: None
   1: VPAID 1.0
   2: VPAID 2.0
   3: MRAID 1.0:
   4: ORMMA
   5: MRAID 2.0

#### ~~maxduration?~~

> `readonly` `optional` **maxduration**: `number`

Integer that defines the maximum video ad duration in seconds.

#### ~~mimes?~~

> `readonly` `optional` **mimes**: `string`[]

Array of strings listing the content MIME types supported

#### ~~minduration?~~

> `readonly` `optional` **minduration**: `number`

Integer that defines the minimum video ad duration in seconds.

#### ~~playback\_method?~~

> `readonly` `optional` **playback\_method**: (`"auto_play_sound_on"` \| `"auto_play_sound_off"` \| `"click_to_play"` \| `"mouseover"` \| `"auto_play_sound_unknown"`)[]

playback_method  Array of strings listing playback methods supported by the publisher.

#### ~~skippable?~~

> `readonly` `optional` **skippable**: `boolean`

Boolean which, if true, means the user can click a button to skip the video ad.
Defaults to false.

#### ~~startdelay?~~

> `readonly` `optional` **startdelay**: `number`

Integer that determines whether to show the ad before, during, or after video content.
If > 0, position is mid-roll and value indicates start delay, in seconds.
Allowed values: Pre-roll: 0 (default); Mid-roll: -1 ; Post-roll: -2.

#### See

https://prebid.org/dev-docs/bidders.html#appnexus-video-object
