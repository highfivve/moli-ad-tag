# Interface: IImproveDigitalParams

> ImproveDigital bid parameters.

## See

 - https://github.com/prebid/Prebid.js/blob/master/modules/improvedigitalBidAdapter.js
 - https://prebid.org/dev-docs/bidders/improvedigital.html

## Properties

### bidFloor?

> `readonly` `optional` **bidFloor**: `number`

Bid floor price

#### Example

```ts
0.01
```

***

### bidFloorCur?

> `readonly` `optional` **bidFloorCur**: `"EUR"`

Bid floor price currency. Supported values: USD (default), EUR, GBP, AUD, DKK, SEK, CZK, CHF, NOK

***

### keyValues?

> `readonly` `optional` **keyValues**: `object`

Optional field to add additional targeting values.
Arbitrary keys can be added. The value is always a string array.

#### Index Signature

 \[`key`: `string`\]: `string`[]

***

### placementId

> `readonly` **placementId**: `number`

The placement ID from Improve Digital.

***

### publisherId

> `readonly` **publisherId**: `number`

The publisher ID from Improve Digital.
