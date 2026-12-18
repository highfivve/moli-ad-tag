# Interface: IZeotapIdPlusIdProvider

> ID+, powered by zeotap, enables the marketing ecosystem to overcome challenges posed by the demise of identifiers
> and a fast-changing regulatory landscape. ID+ is an open invitation to the entire industry to build the future
> of identity together.

## See

https://docs.prebid.org/dev-docs/modules/userId.html#id

## Extends

- `IUserIdProvider`\<`"zeotapIdPlus"`\>

## Properties

### bidders?

> `readonly` `optional` **bidders**: [`BidderCode`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/type-aliases/BidderCode.md)[]

An array of bidder codes to which this user ID may be sent.

#### Inherited from

`IUserIdProvider.bidders`

***

### name

> `readonly` **name**: `"zeotapIdPlus"`

the provider name

#### Inherited from

`IUserIdProvider.name`

***

### storage?

> `readonly` `optional` **storage**: [`IUserIdStorage`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/userSync/interfaces/IUserIdStorage.md)

The publisher can specify some kind of local storage in which to store the results of the call to get
the user ID. This can be either cookie or HTML5 storage. This is not needed when value is specified or
the ID system is managing its own storage

#### Inherited from

`IUserIdProvider.storage`

***

### value?

> `readonly` `optional` **value**: `any`

Used only if the page has a separate mechanism for storing a User ID. The value is an object containing the
values to be sent to the adapters.

#### Inherited from

`IUserIdProvider.value`
