# Interface: ISupplyChainConfig

> > `readonly` **config**: `ISupplyChainObject`

## Properties

### config

This is the full Supply Chain object sent to bidders conforming to
the IAB OpenRTB SupplyChain Object Specification.

#### See

https://github.com/InteractiveAdvertisingBureau/openrtb/blob/master/supplychainobject.md

***

### validation

> `readonly` **validation**: `"strict"` \| `"relaxed"` \| `"off"`

'strict': In this mode, schain object will not be passed to adapters if it is invalid. Errors are thrown for
invalid schain object. 'relaxed': Errors are thrown for an invalid schain object but the invalid schain object
is still passed to adapters. 'off': No validations are performed and schain object is passed as-is to adapters.

The default value is 'strict'
