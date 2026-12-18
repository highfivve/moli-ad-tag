# Interface: IAppNexusASTApp

> > `readonly` **device\_id**: `AppNexusASTAppDeviceId`

## Properties

### device\_id

Object that contains the advertising identifiers of the user (idfa, aaid, md5udid, sha1udid, or windowsadid).

***

### geo?

> `readonly` `optional` **geo**: `object`

Object that contains the latitude (lat) and longitude (lng) of the user.

#### lat

> `readonly` **lat**: `number`

#### lng

> `readonly` **lng**: `number`

***

### id?

> `readonly` `optional` **id**: `string`

The App ID.

#### Example

```ts
'B1O2W3M4AN.com.prebid.webview'
```
