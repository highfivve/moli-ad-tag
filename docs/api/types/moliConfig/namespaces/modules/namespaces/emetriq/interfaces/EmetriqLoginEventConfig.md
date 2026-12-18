# Interface: EmetriqLoginEventConfig

> > `readonly` `optional` **guid**: `string`

## Properties

### guid?

a `Base64` encoded `SHA-256` of user’s email address (in lower case and UTF-8 encoded). For event imports it is
necessary to URL encode it. See [Example GUID hashing](https://docs.xdn.emetriq.de/#hashing) for comparing your implementation with expected results.

#### See

https://docs.xdn.emetriq.de/#hashing

***

### partner

> `readonly` **partner**: `string`

This is a special ID assigned to the partner by emetriq.
