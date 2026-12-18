# Interface: CriteoOpenRtb2UserExt

> Criteo specific extension for the OpenRTB User object

## Properties

### data?

> `readonly` `optional` **data**: `object`

#### eids

> `readonly` **eids**: [`CriteoOpenRtb2UserExtEids`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/firstpartydata/interfaces/CriteoOpenRtb2UserExtEids.md)[]

#### See

https://publisherdocs.criteotilt.com/prebid/#hashed-emails

***

### deviceid?

> `readonly` `optional` **deviceid**: `string`

always set `deviceidtype` along.

***

### deviceidtype?

> `readonly` `optional` **deviceidtype**: `"gaid"` \| `"idfa"`
