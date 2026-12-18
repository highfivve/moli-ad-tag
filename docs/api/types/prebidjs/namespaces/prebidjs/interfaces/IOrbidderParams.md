# Interface: IOrbidderParams

> orbidder bid params

## See

https://docs.prebid.org/dev-docs/bidders/orbidder.html

## Properties

### accountId

> `readonly` **accountId**: `string`

Orbidder Account ID.

#### Example

```ts
`"someAccount"`
```

***

### bidfloor?

> `readonly` `optional` **bidfloor**: `number`

Placement floor price.

#### Example

```ts
`1.23`
```

***

### keyValues?

> `readonly` `optional` **keyValues**: `object`

Custom key/value object

#### Index Signature

 \[`key`: `string`\]: `string`

#### Example

```ts
`{"key":"value"}`
```

***

### placementId

> `readonly` **placementId**: `string`

Placement Id.

#### Example

```ts
`"somePlacement"`
```
