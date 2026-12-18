# Interface: IID5Provider

> The ID5 Universal ID that is delivered to Prebid will be encrypted by ID5 with a rotating key to avoid
> unauthorized usage and to enforce privacy requirements. Therefore, we strongly recommend setting
> `storage.refreshInSeconds` to 8 hours (8*3600 seconds) to ensure all demand partners receive an ID that
> has been encrypted with the latest key, has up-to-date privacy signals, and allows them to transact against it.

## See

http://prebid.org/dev-docs/modules/userId.html#id5-universal-id

## Extends

- `IParameterizedUserIdProvider`\<[`IID5ProviderParams`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/userSync/interfaces/IID5ProviderParams.md), `"id5Id"`\>

## Properties

### bidders?

> `readonly` `optional` **bidders**: [`BidderCode`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/type-aliases/BidderCode.md)[]

An array of bidder codes to which this user ID may be sent.

#### Inherited from

`IParameterizedUserIdProvider.bidders`

***

### name

> `readonly` **name**: `"id5Id"`

the provider name

#### Inherited from

`IParameterizedUserIdProvider.name`

***

### params

> `readonly` **params**: [`IID5ProviderParams`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/userSync/interfaces/IID5ProviderParams.md)

provider specific params

#### Inherited from

`IParameterizedUserIdProvider.params`

***

### storage?

> `readonly` `optional` **storage**: [`IUserIdStorage`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/userSync/interfaces/IUserIdStorage.md)

The publisher can specify some kind of local storage in which to store the results of the call to get
the user ID. This can be either cookie or HTML5 storage. This is not needed when value is specified or
the ID system is managing its own storage

#### Inherited from

`IParameterizedUserIdProvider.storage`

***

### value?

> `readonly` `optional` **value**: `any`

Used only if the page has a separate mechanism for storing a User ID. The value is an object containing the
values to be sent to the adapters.

#### Inherited from

`IParameterizedUserIdProvider.value`
