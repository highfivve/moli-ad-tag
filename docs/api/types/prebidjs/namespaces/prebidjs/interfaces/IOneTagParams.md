# Interface: IOneTagParams

> https://docs.prebid.org/dev-docs/bidders/onetag.html

## See

## Properties

### ext?

> `readonly` `optional` **ext**: `object`

A set of custom key-value pairs

#### Index Signature

 \[`key`: `string`\]: `string` \| `undefined`

#### placement\_name?

> `readonly` `optional` **placement\_name**: `string`

OneTag automatically maps placements using the `code` parameter of the Prebid ad unit.
You can override this, with this parameter

***

### pubId

> `readonly` **pubId**: `string`

The publisher’s ID provided by OneTag

#### Example

```ts
`'386276e072'`
```
