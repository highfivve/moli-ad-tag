# Interface: IGumGumParams

> > `readonly` `optional` **iriscat**: `string`

## Properties

### iriscat?

Iris.tv segments

#### Example

```ts
`'segment1,segment2'`
```

***

### irisid?

> `readonly` `optional` **irisid**: `string`

Iris.tv ID

#### Example

```ts
`'iris_6f9285823a4'`
```

***

### product?

> `readonly` `optional` **product**: `"skins"`

Product Type
required for new supported products like ‘skins’

***

### pubId?

> `readonly` `optional` **pubId**: `number`

PublisherId
required for all bid requests tracking multiple domains or sites

#### Example

```ts
`123`
```

***

### slot?

> `readonly` `optional` **slot**: `string` \| `number`

Slot ID
required for slot placement only

#### Example

```ts
`9`
```

***

### zone

> `readonly` **zone**: `string`

TrackingID.
required for all bid requests tracking a single domain or site

#### Example

```ts
`'ggumtest'`
```
