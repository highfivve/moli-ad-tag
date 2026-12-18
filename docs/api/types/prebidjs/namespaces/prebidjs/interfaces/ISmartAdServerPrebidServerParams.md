# Interface: ISmartAdServerPrebidServerParams

> https://help.smartadserver.com/s/article/Prebid-Server-setup

## See

## Properties

### formatId?

> `readonly` `optional` **formatId**: `number`

The placement format ID
 Optional, but must be filled along with pageId and formatId.

#### Example

```ts
1234
```

***

### networkId

> `readonly` **networkId**: `number`

The network ID.

***

### pageId?

> `readonly` `optional` **pageId**: `number`

The placement page ID
Optional, but must be filled along with pageId and formatId.

#### Examples

1234

***

### siteId?

> `readonly` `optional` **siteId**: `number`

The placement site ID
Optional, but must be filled along with pageId and formatId.

#### Example

```ts
1234
```

***

### target?

> `readonly` `optional` **target**: `string`

Keyword targeting.

#### Example

```ts
sport=tennis
```
