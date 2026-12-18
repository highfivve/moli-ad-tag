# Interface: IRubiconParams

> http://prebid.org/dev-docs/bidders/rubicon.html

## See

## Properties

### accountId

> `readonly` **accountId**: `string`

The publisher account ID

#### Example

```ts
'4934'
```

***

### bidonmultiformat?

> `readonly` `optional` **bidonmultiformat**: `boolean`

By default, the Magnite exchange will bid on only one media type in this order: video, banner, native.
Setting this flag to true will cause it to bid on all mediatypes.

***

### floor?

> `readonly` `optional` **floor**: `number`

Sets the global floor – no bids will be made under this value.

#### Example

```ts
0.50
```

***

### inventory?

> `readonly` `optional` **inventory**: `object`

An object defining arbitrary key-value pairs concerning the page for use in targeting. The values must be arrays.

#### Index Signature

 \[`key`: `string`\]: `string`[]

#### Example

```ts
`{"rating":["5-star"], "prodtype":["tech","mobile"]}`
```

***

### position?

> `readonly` `optional` **position**: `"atf"` \| `"btf"`

Set the page position. Valid values are “atf” and “btf”.

***

### siteId

> `readonly` **siteId**: `string`

The site ID

#### Example

```ts
'13945'
```

***

### sizes?

> `readonly` `optional` **sizes**: `number`[]

Array of Rubicon Project size IDs. If not specified, the system will try to
convert from the AdUnit's mediaTypes.banner.sizes.

***

### userId?

> `readonly` `optional` **userId**: `string`

Site-specific user ID may be reflected back in creatives for analysis.
Note that userId needs to be the same for all slots.

***

### video?

> `readonly` `optional` **video**: `object`

Video targeting parameters
Required for video

#### language?

> `readonly` `optional` **language**: `string`

ed	Indicates the language of the content video, in ISO 639-1/alpha2. Highly recommended for successful
monetization for pre-, mid-, and post-roll video ads. Not applicable for interstitial and outstream.

##### Example

```ts
'en'
```

#### size\_id?

> `readonly` `optional` **size\_id**: `203` \| `201`

203 for outstream and 201 for instream

***

### visitor?

> `readonly` `optional` **visitor**: `object`

An object defining arbitrary key-value pairs concerning the visitor for use in targeting. The values must be arrays.

#### Index Signature

 \[`key`: `string`\]: `string`[]

#### Example

```ts
`{"ucat":["new"], "search":["iphone"]}`
```

***

### zoneId

> `readonly` **zoneId**: `string`

The zone ID

#### Example

```ts
'23948'
```
