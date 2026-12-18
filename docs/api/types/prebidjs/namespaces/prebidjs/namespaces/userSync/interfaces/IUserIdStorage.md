# Interface: IUserIdStorage

> > `readonly` **expires**: `number`

## Properties

### expires

How long (in **days**) the user ID information will be stored. If this parameter isn't specified, session
cookies are used in cookie-mode, and local storage mode will create new IDs on every page.

Note: This field is optional, but prebid strongly requires it so we make it mandatory.

***

### name

> `readonly` **name**: `string`

The name of the cookie or html5 local storage where the user ID will be stored.

#### Example

```ts
'_unifiedId'
```

***

### refreshInSeconds?

> `readonly` `optional` **refreshInSeconds**: `number`

NOT APPLICABLE FOR SharedId
The amount of time (in **seconds**) the user ID should be cached in storage before calling the provider again
to retrieve a potentially updated value for their user ID. If set, this value should equate to a time period
less than the number of days defined in `storage.expires`.

By default the ID will not be refreshed until it expires.

***

### type

> `readonly` **type**: `"cookie"` \| `"html5"` \| `"cookie&html5"`

The publisher can specify some kind of local storage in which to store the results of the call to get the
 user ID. This can be either cookie or HTML5 storage. This is not needed when value is specified or the
 ID system is managing its own storage

***

### value?

> `readonly` `optional` **value**: `any`

NOT APPLICABLE FOR SharedId
Used only if the page has a separate mechanism for storing a User ID. The value is an object containing the
values to be sent to the adapters.

#### Example

```json
{"tdid": "1111", "pubcid": {2222}, "id5id": "ID5-12345" }
```
