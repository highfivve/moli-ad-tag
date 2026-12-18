# Interface: IFloorSchema

> Configure under what conditions which floor price applies. This can be
> arbitrarily complex or super simple.

## Floor price schema

## Properties

### delimiter

> `readonly` **delimiter**: `string`

configure the delimiter that separates the keys in the values
properties and converts them into fields.

#### Default

`|`

***

### fields

> `readonly` **fields**: [`IFloorSchemaFields`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/floors/type-aliases/IFloorSchemaFields.md)[]

A list of fields tha appear in the `values` key. Allows to configure
floor prices on different dimensions.

Supported values are: `gptSlot`, `adUnitCode`, `mediaType`, `size`, `domain`
