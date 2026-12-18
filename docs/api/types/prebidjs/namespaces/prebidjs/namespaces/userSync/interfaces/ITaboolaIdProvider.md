# Interface: ITaboolaIdProvider

> https://docs.prebid.org/dev-docs/modules/userid-submodules/taboola.html

## See

## Extends

- `IParameterizedUserIdProvider`\<[`ITaboolaIdProviderParams`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/userSync/interfaces/ITaboolaIdProviderParams.md), `"taboolaId"`\>

## Properties

### bidders?

> `readonly` `optional` **bidders**: [`BidderCode`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/type-aliases/BidderCode.md)[]

An array of bidder codes to which this user ID may be sent.

#### Inherited from

`IParameterizedUserIdProvider.bidders`

***

### name

> `readonly` **name**: `"taboolaId"`

the provider name

#### Inherited from

`IParameterizedUserIdProvider.name`

***

### params

> `readonly` **params**: [`ITaboolaIdProviderParams`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/userSync/interfaces/ITaboolaIdProviderParams.md)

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
