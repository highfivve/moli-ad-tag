# Type Alias: GumGumFormatFilter

> > **GumGumFormatFilter**: `object`

## Type declaration

### auid?

> `readonly` `optional` **auid**: `number`

Stands for _ad id_ and contains the format delivered.

- `59` = in-screen cascade (former mobile skin)
- `39` = in-screen expandable (mobile expandable)

If not set, then the `auid` will not be considered for filtering.

### bidder

> `readonly` **bidder**: *typeof* [`GumGum`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/variables/GumGum.md)
