# Interface: IPubMaticParams

> > `readonly` **adSlot**: `string`

## Properties

### adSlot

The adslot definition encodes the ad slot name and size.

Format : [adSlot name| adSlot id]@[width]x[height]
Example: pubmatic_test@300x250
Example: 123456@300x250

***

### currency?

> `readonly` `optional` **currency**: `"EUR"` \| `"USD"`

Bid currency
Value configured only in the 1st adunit will be passed on.
Values if present in subsequent adunits, will be ignored.

***

### kadfloor?

> `readonly` `optional` **kadfloor**: `string`

Bid Floor

#### Example

```ts
'1.75'
```

***

### outstreamAU?

> `readonly` `optional` **outstreamAU**: `string`

Oustream AdUnit described in Blue BillyWig UI. This field is mandatory if mimeType is described as video and
context is outstream (i.e., for outstream videos).

The code calls this 'rendererCode'.

#### Example

```ts
'renderer_test_pubmatic'
```

***

### publisherId

> `readonly` **publisherId**: `string`

***

### video?

> `readonly` `optional` **video**: `object`

Vide parameters. Required if mediaType contains `video`.

#### api?

> `readonly` `optional` **api**: (`1` \| `2` \| `3` \| `4` \| `5`)[]

API frameworks supported
Values:
  1: VPAID 1.0
  2: VPAID 2.0
  3: MRAID-1
  4: ORMMA
  5: MRAID-2

##### Example

```ts
`[1, 2]`
```

#### battr?

> `readonly` `optional` **battr**: `number`[]

Blocked creative attributes,

##### See

[OpenRTB 2.5 specification, List 5.3 for values](https://www.iab.com/wp-content/uploads/2016/03/OpenRTB-API-Specification-Version-2-5-FINAL.pdf)

##### Example

```ts
`[3, 9]`
```

#### linearity?

> `readonly` `optional` **linearity**: `2` \| `1`

Indicates if the impression is linear or nonlinear
Values:
  1: Linear/In-Stream
  2: Non-Linear/Overlay.

#### maxbitrate?

> `readonly` `optional` **maxbitrate**: `number`

Maximum bit rate in Kbps.

#### maxduration?

> `readonly` `optional` **maxduration**: `number`

Maximum ad duration in seconds

#### mimes

> `readonly` **mimes**: (`"video/mp4"` \| `"video/webm"` \| `"video/flv"` \| `"video/H264"` \| `"video/ogg"` \| `"video/MPV"`)[]

##### See

https://www.iana.org/assignments/media-types/media-types.xhtml#video

##### Example

```ts
`['video/mp4','video/x-flv']`
```

#### minbitrate?

> `readonly` `optional` **minbitrate**: `number`

Minimum bit rate in Kbps.

#### minduration?

> `readonly` `optional` **minduration**: `number`

Minimum ad duration in seconds

#### placement?

> `readonly` `optional` **placement**: `2` \| `1` \| `3` \| `4` \| `5`

Video placement type.

  1: In-Stream
  2: In-Banner
  3: In-Article
  4: In-Feed
  5: Interstitial/Slider/Floating

##### See

[OpenRTB 2.5 specification, List 5.9 for Values](https://www.iab.com/wp-content/uploads/2016/03/OpenRTB-API-Specification-Version-2-5-FINAL.pdf)

#### playbackmethod?

> `readonly` `optional` **playbackmethod**: `2` \| `1` \| `3` \| `4`

Defines whether inventory is user-initiated or autoplay sound on/off
Values:
 1: Auto-play, sound on
 2: Auto-play, sound off
 3: Click-to-play
 4: mouse-over

#### protocols?

> `readonly` `optional` **protocols**: (`1` \| `2` \| `3` \| `4` \| `5` \| `6`)[]

Supported video bid response protocols
Values
  1: VAST 1.0
  2: VAST 2.0
  3: VAST 3.0
  4: VAST 1.0 Wrapper
  5: VAST 2.0 Wrapper
  6: VAST 3.0 Wrapper

##### Example

```ts
`[5, 6]`
```

#### skippable?

> `readonly` `optional` **skippable**: `boolean`

If ‘true’, user can skip ad
