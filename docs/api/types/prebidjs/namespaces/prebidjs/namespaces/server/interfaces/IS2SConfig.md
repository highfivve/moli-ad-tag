# Interface: IS2SConfig

> - https://docs.prebid.org/dev-docs/publisher-api-reference.html#setConfig-Server-to-Server
>  - https://docs.prebid.org/dev-docs/modules/prebidServer.html#configuration

## See

## Properties

### accountId

> `readonly` **accountId**: `string`

Your Prebid Server account ID. This is obtained from whoever's hosting your Prebid Server.

***

### adapter

> `readonly` **adapter**: `"prebidServer"`

Adapter to use to connect to Prebid Server.

Defaults to 'prebidServer'

***

### adapterOptions?

> `readonly` `optional` **adapterOptions**: [`AdapterOptions`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/server/type-aliases/AdapterOptions.md)

Arguments will be added to resulting OpenRTB payload to Prebid Server in every impression
object at `request.imp[].ext.BIDDER`.

***

### allowUnknownBidderCodes?

> `readonly` `optional` **allowUnknownBidderCodes**: `boolean`

Allow Prebid Server to bid on behalf of bidders that are not explicitly listed in the adUnit.

#### Default

```ts
false
```

***

### bidders

> `readonly` **bidders**: readonly [`BidderCode`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/type-aliases/BidderCode.md)[]

Which bidders auctions should take place on the server side

***

### coopSync?

> `readonly` `optional` **coopSync**: `boolean`

Whether or not PBS is allowed to perform “cooperative syncing” for bidders not on this page.
Publishers help each other improve match rates by allowing this.

#### Default

```ts
is true.
```

***

### defaultTtl?

> `readonly` `optional` **defaultTtl**: `number`

Configures the default TTL in the Prebid Server adapter to use when Prebid Server
does not return a bid TTL - 60 if not set

***

### defaultVendor?

> `readonly` `optional` **defaultVendor**: [`BidderCode`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/type-aliases/BidderCode.md)

Automatically includes all following options in the config with vendor's default values.
Individual properties can be overridden by including them in the config along with this setting.

***

### enabled

> `readonly` **enabled**: `boolean`

Enables this s2sConfig block - defaults to false

***

### endpoint

> `readonly` **endpoint**: [`Endpoint`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/server/type-aliases/Endpoint.md)

Defines the auction endpoint for the Prebid Server cluster

***

### extPrebid?

> `readonly` `optional` **extPrebid**: [`ExtPrebid`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/server/type-aliases/ExtPrebid.md)

Arguments will be added to resulting OpenRTB payload to Prebid Server in `request.ext.prebid`.

#### Example

```javascript
extPrebid: {
  cache: {
    vastxml: { returnCreative: false }
  },
  targeting: {
    pricegranularity: {"ranges": [{"max":40.00,"increment":1.00}]}
  }
}
```

***

### name?

> `readonly` `optional` **name**: `string`

An optional name for this configuration. This is necessary if you have multiple configurations and want to
reference them in a `BidObject` via the `module` property.

***

### syncEndpoint

> `readonly` **syncEndpoint**: [`Endpoint`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/server/type-aliases/Endpoint.md)

Defines the cookie_sync endpoint for the Prebid Server cluster

***

### syncTimeout?

> `readonly` `optional` **syncTimeout**: `number`

Maximum number of milliseconds allowed for each server-side userSync to load.

#### Default

```ts
is 1000.
```

***

### syncUrlModifier?

> `readonly` `optional` **syncUrlModifier**: `any`

Function to modify a bidder's sync url before the actual call to the sync endpoint.
Bidder must be enabled for s2sConfig.

***

### timeout

> `readonly` **timeout**: `number`

number of milliseconds allowed for the server-side auctions. This should be approximately 200ms-300ms less
than your Prebid.js timeout to allow for all bids to be returned in a timely manner.

See the Additional Notes below for more information.

***

### userSyncLimit?

> `readonly` `optional` **userSyncLimit**: `number`

Max number of userSync URLs that can be executed by Prebid Server cookie_sync per request. If not defined,
PBS will execute all userSync URLs included in the request.
