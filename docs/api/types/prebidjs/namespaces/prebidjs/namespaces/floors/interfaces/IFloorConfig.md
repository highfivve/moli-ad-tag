# Interface: IFloorConfig

> > `readonly` `optional` **data**: [`IFloorsData`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/floors/interfaces/IFloorsData.md)

## Properties

### data?

## Package-Level Floors

This approach is intended for scenarios where the Publisher or their Prebid managed service provider
periodically appends updated floor data to the Prebid.js package. In this model, there could be more floor
data present to cover AdUnits across many pages.

By defining floor data with setConfig, the Price Floors Module will map GPT ad slots to AdUnits as needed.
It does this in the same way as the `setTargetingForGPTAsync()` function – first looking for an `AdUnit.code`
that matches the slot name, then looking for an `AdUnit.code` that matches the div id of the named GPT slot.

***

### enabled?

> `readonly` `optional` **enabled**: `boolean`

Disable floor price module

#### Default

```ts
true
```

***

### enforcement?

> `readonly` `optional` **enforcement**: [`IFloorEnforcementConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/floors/interfaces/IFloorEnforcementConfig.md)

Configure the  floor price enforcement behaviour.

***

### floorMin?

> `readonly` `optional` **floorMin**: `number`

The mimimum CPM floor used by the Price Floors Module (as of 4.13).
 The Price Floors Module will take the greater of floorMin and the
 matched rule CPM when evaluating `getFloor()` and enforcing floors.

***

### floorProvider?

> `readonly` `optional` **floorProvider**: `string`

Optional atribute (as of prebid version 4.1) used to signal to the Floor Provider’s Analytics adapter their
floors are being applied. They can opt to log only floors that are applied when they are the provider.
If floorProvider is supplied in both the top level of the floors object and within the data object,
the data object’s configuration shall prevail.

***

### skipRate?

> `readonly` `optional` **skipRate**: `number`

`skipRate` is a random function whose input value is any integer 0 through 100 to determine when to skip all
 floor logic, where 0 is always use floor data and 100 is always skip floor data. The use case is for
 publishers or floor providers to learn bid behavior when floors are applied or skipped. Analytics adapters
 will have access to model version (if defined) when skipped is true to signal the Price Floors Module is in
 floors mode. If skipRate is supplied in both the root level of the floors object and within the data object,
 the skipRate configuration within the data object shall prevail.

#### Default

```ts
0
```
