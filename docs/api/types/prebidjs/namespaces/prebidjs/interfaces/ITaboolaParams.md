# Interface: ITaboolaParams

> https://docs.prebid.org/dev-docs/bidders/taboola.html

## See

## Properties

### pageType?

> `readonly` `optional` **pageType**: `string`

Kind of content present in the page. Recommended.

#### Example

```ts
`'homepage'`
```

***

### position?

> `readonly` `optional` **position**: `0` \| `1` \| `3` \| `4` \| `5` \| `6` \| `7`

NOTE: this information is also present in `mediaTypes.banner.pos`.
      however taboola is not using that field, but rather the `position` field in
      its own `params` object.

OpenRTB page position value:

- 0=unknown
- 1=above-the-fold
- 3=below-the-fold
- 4=header
- 5=footer
- 6=sidebar
- 7=full-screen

#### See

https://www.iab.com/wp-content/uploads/2016/03/OpenRTB-API-Specification-Version-2-5-FINAL.pdf

***

### publisherDomain?

> `readonly` `optional` **publisherDomain**: `string`

Publisher Domain (server-side adapter only)

#### Example

```ts
`'example.com'`
```

***

### publisherId

> `readonly` **publisherId**: `string`

Numeric Publisher ID (as provided by Taboola)

#### Example

```ts
`'1234567'`
```

***

### tagId

> `readonly` **tagId**: `string`

Tag ID / Unique Placement Name

#### Example

```ts
`'Below The Article'`
```
