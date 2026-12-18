# Interface: IYieldlabParams

> > `readonly` `optional` **adSize**: `string`

## Properties

### adSize?

Override the default prebid size.

 The current implementation takes the the first size from the sizes array and uses
 it. As we have a mulit-size setup, this doesn't work. So this parameter is required
 for us.

#### Example

```ts
970x250
```

***

### adslotId

> `readonly` **adslotId**: `string`

Yieldlab Adslot ID

***

### supplyId

> `readonly` **supplyId**: `string`

Yieldlab Supply ID. Please reach out to your account management for more information.

***

### targeting?

> `readonly` `optional` **targeting**: `object`

A simple key-value map

#### Index Signature

 \[`key`: `string`\]: `string`
