# Interface: IEncryptedSignalSource

> > `readonly` `optional` **customFunc**: () => `any`

## Properties

### customFunc()?

This function will be defined for custom sources only and called which
will return the custom data set from the page

#### Returns

`any`

***

### encrypt

> `readonly` **encrypt**: `boolean`

Should be set to false by default.

***

### source

> `readonly` **source**: [`EIDSource`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/userSync/type-aliases/EIDSource.md)[]

An array of sources for which signals needs to be registered

#### See

https://github.com/prebid/Prebid.js/blob/master/modules/userId/eids.md
