# Interface: IRichAudienceParams

> https://docs.prebid.org/dev-docs/bidders/richaudience.html

## See

## Properties

### ifa?

> `readonly` `optional` **ifa**: `string`

Identifier For Advertisers

#### Example

```ts
`'AAAAAAAAA-BBBB-CCCC-1111-222222220000234234234234234'`
```

***

### keywords?

> `readonly` `optional` **keywords**: `string`

A key-value applied only to the configured bid. This value is optional. Strings separated by semicolon.

#### Example

```ts
`car=mercedes;car=audi;`
```

***

### pid

> `readonly` **pid**: `string`

The placement ID from Rich Audience.

#### Example

```ts
`'ADb1f40rmi'`
```

***

### player?

> `readonly` `optional` **player**: `object`

Object containing video targeting parameters.

#### end?

> `readonly` `optional` **end**: `"open"` \| `"close"`

End mode of the player open or close

#### init?

> `readonly` `optional` **init**: `"open"` \| `"close"`

Start mode of the player open or close

#### skin?

> `readonly` `optional` **skin**: `"light"` \| `"dark"`

Choose the background color

***

### supplyType

> `readonly` **supplyType**: `"site"` \| `"app"`

Define if site or app.
