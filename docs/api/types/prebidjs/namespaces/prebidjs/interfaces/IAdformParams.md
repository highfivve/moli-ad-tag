# Interface: IAdformParams

> Adform bid params

## See

https://docs.prebid.org/dev-docs/bidders/adf.html

## Properties

### adxDomain?

> `readonly` `optional` **adxDomain**: `string`

The Adform domain

#### Example

```ts
'adx.adform.net'
```

***

### cdims?

> `readonly` `optional` **cdims**: `string`

Comma-separated creative dimentions

#### Example

```ts
'300x250'
```

***

### mid

> `readonly` **mid**: `number`

#### Example

```ts
12345
```

***

### minp?

> `readonly` `optional` **minp**: `number`

Minimum CPM price

#### Example

```ts
2.55
```

***

### mkv?

> `readonly` `optional` **mkv**: `string`

Comma-separated key-value pairs

#### Example

```ts
'city:NY'
```

***

### mkw?

> `readonly` `optional` **mkw**: `string`

Comma-separated keywords

#### Example

```ts
'news,sport'
```

***

### priceType?

> `readonly` `optional` **priceType**: `"net"` \| `"gross"`

An expected price type (net or gross) of bids

#### Example

```ts
'net'
```

***

### url?

> `readonly` `optional` **url**: `string`

Custom targeting URL

#### Example

```ts
'https://some.app/?home'
```
