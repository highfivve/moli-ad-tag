# Interface: IUspConfig

> This consent management module is designed to support the California Consumer Privacy Act (CCPA). The IAB has
> generalized these guidelines to cover future regulations, referring to the feature as "US Privacy".

## See

https://docs.prebid.org/dev-docs/modules/consentManagementUsp.html

## Properties

### cmpApi

> `readonly` **cmpApi**: `"iab"`

The USP-API interface that is in use. Supported values are `iab` or `static`.
Static allows integrations where IAB-formatted strings are provided in a non-standard way.

#### Default

`iab`

***

### timeout?

> `readonly` `optional` **timeout**: `number`

Length of time (in milliseconds) to allow the USP-API to obtain the CCPA string.

#### Default

```ts
50
```
