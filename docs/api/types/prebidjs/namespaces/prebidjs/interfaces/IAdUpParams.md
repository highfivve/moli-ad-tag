# Interface: IAdUpParams

> AdUp Technology bid params

## See

https://docs.prebid.org/dev-docs/bidders/aduptech

## Properties

### adtest?

> `readonly` `optional` **adtest**: `boolean`

Impressions and clicks will not be tracked if enabled

***

### placement

> `readonly` **placement**: `string`

Unique placement id per publisher

#### Example

```ts
'5678'
```

***

### publisher

> `readonly` **publisher**: `string`

Unique publisher id

#### Example

```ts
'1234'
```

***

### query?

> `readonly` `optional` **query**: `string`

Semicolon separated list of keywords

#### Example

```ts
'urlaub;ibiza;mallorca'
```
