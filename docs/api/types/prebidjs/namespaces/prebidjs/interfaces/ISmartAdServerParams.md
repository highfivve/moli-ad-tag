# Interface: ISmartAdServerParams

> Smart bid parameters

## See

 - https://prebid.org/dev-docs/bidders/smartadserver.html
 - https://docs.prebid.org/dev-docs/bidders/equativ.html

## Properties

### bidfloor?

> `readonly` `optional` **bidfloor**: `number`

Bid floor for this placement in USD or in the currency specified by the currency parameter. (Default: 0.0)

***

### currency?

> `readonly` `optional` **currency**: `"EUR"` \| `"USD"`

Override the default currency code (ISO 4217) of the ad request. (Default: 'USD')

***

### domain

> `readonly` **domain**: `string`

The network domain
example: "https://prg.smartadserver.com"

***

### formatId

> `readonly` **formatId**: `number`

The placement format ID
 example: 1234

***

### pageId

> `readonly` **pageId**: `number`

The placement page ID
examples: 1234

***

### siteId

> `readonly` **siteId**: `number`

The placement site ID
example: 1234

***

### video?

> `readonly` `optional` **video**: `object`

Parameter object for instream video.

This is also required for outstream

#### protocol

> `readonly` **protocol**: `number`

Maximum open RTB video protocol supported.

Despite being marked as optionl, this is required for ad slots with
mediaType `video`

##### Example

```ts
8 (VAST 4.0 wrapper)
```

#### startDelay?

> `readonly` `optional` **startDelay**: `2` \| `1` \| `3`

Allowed values:
 - 1 (generic pre-roll, default)
 - 2 (generic mid-roll)
 - 3 (generic post-roll)
