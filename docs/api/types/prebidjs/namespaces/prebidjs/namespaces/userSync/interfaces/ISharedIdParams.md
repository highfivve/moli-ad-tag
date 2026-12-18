# Interface: ISharedIdParams

> > `readonly` `optional` **create**: `boolean`

## Properties

### create?

For publisher server support only. If true, the publisher’s server will create the (pubcid) cookie.
Default is true.

***

### extend?

> `readonly` `optional` **extend**: `boolean`

If true, the expiration time of the stored IDs will be refreshed during each page load. Default is false.

***

### pixelUrl?

> `readonly` `optional` **pixelUrl**: `string`

For publisher server support only. Where to call out to for a server cookie – see Prebid Identity for more information.
