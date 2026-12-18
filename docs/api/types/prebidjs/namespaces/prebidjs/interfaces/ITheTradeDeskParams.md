# Interface: ITheTradeDeskParams

> https://docs.prebid.org/dev-docs/bidders/ttd.html

## See

## Properties

### banner?

> `readonly` `optional` **banner**: `any`

Display banner targeting parameters.

***

### placementId?

> `readonly` `optional` **placementId**: `string`

This field is optional if GPID is passed through the GPT module https://docs.prebid.org/dev-docs/modules/gpt-pre-auction.html.
If that module isn’t used, the GPID value should be passed in this field.

#### See

https://docs.prebid.org/dev-docs/modules/gpt-pre-auction.html

***

### publisherId

> `readonly` **publisherId**: `string`

The publisher ID. If there is a sellers.json, this should be the same as the seller_id in the
sellers.json for the site being trafficked. If there is no sellers.json, this should be hardcoded to “1”.

#### Example

```ts
`'1427ab10f2e448057ed3b422'`
```

***

### supplySourceId

> `readonly` **supplySourceId**: `string`

The TTD-provided supply source name.

#### Example

```ts
`'supplier'`
```
