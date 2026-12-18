# Interface: IFloorsData

> IFloor module for adUnit.

## See

https://docs.prebid.org/dev-docs/modules/floors.html

## Properties

### currency?

> `readonly` `optional` **currency**: [`ICurrency`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/currency/type-aliases/ICurrency.md)

Currency of floor data. Floor Module will convert currency where
 necessary. See Currency section for more details.

***

### default?

> `readonly` `optional` **default**: `number`

Floor used if no matching rules are found.

***

### floorProvider?

> `readonly` `optional` **floorProvider**: `string`

Optional atribute (as of prebid version 4.2) used to signal to the Floor Provider’s Analytics adapter their
floors are being applied. They can opt to log only floors that are applied when they are the provider.
If floorProvider is supplied in both the top level of the floors object and within the data object,
the data object’s configuration shall prevail.

***

### floorsSchemaVersion?

> `readonly` `optional` **floorsSchemaVersion**: `2` \| `1`

The module supports two versions of the data schema. Version 1 allows for only one model to be applied in a
given data set, whereas Version 2 allows you to sample multiple models selected by supplied weights.
If no schema version is provided, the module will assume version 1 for the sake of backwards compatibility.

#### Default

```ts
1
```

***

### modelVersion?

> `readonly` `optional` **modelVersion**: `string`

Used by floor providers to train on model version performance.
The expectation is a floor provider’s analytics adapter will pass the
model verson back for algorithm training.

***

### schema?

> `readonly` `optional` **schema**: [`IFloorSchema`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/floors/interfaces/IFloorSchema.md)

allows for flexible definition of how floor data is formatted.

***

### skipRate?

> `readonly` `optional` **skipRate**: `number`

`skipRate` is a random function whose input value is any integer 0 through 100 to determine when to skip all
floor logic, where 0 is always use floor data and 100 is always skip floor data. The use case is for publishers
or floor providers to learn bid behavior when floors are applied or skipped. Analytics adapters will have
access to model version (if defined) when skipped is true to signal the Price Floors Module is in floors mode.

If `skipRate` is supplied in both the root level of the floors object and within the data object, the skipRate
configuration within the data object shall prevail.

#### Default

```ts
0
```

***

### values?

> `readonly` `optional` **values**: [`IFloorValues`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/floors/interfaces/IFloorValues.md)

A series of attributes representing a hash of floor data in a format
defined by the schema object.
