# Interface: IUserSyncConfig

> The user sync configuration options described in this section give publishers control over how adapters behave
> with respect to dropping pixels or scripts to cookie users with IDs. This practice is called “user syncing”
> because the aim is to let the bidders match IDs between their cookie space and the DSP's cookie space. There's a
> good reason for bidders to be doing this – DSPs are more likely to bid on impressions where they know something
> about the history of the user. However, there are also good reasons why publishers may want to control the use of
> these practices:

## Configure User Syncing

- Page performance: Publishers may wish to move ad-related cookie work to much later in the page load after ads
                    and content have loaded.
- User privacy:     Some publishers may want to opt out of these practices even though it limits their users'
                    values on the open market.
- Security:         Publishers may want to control which bidders are trusted to inject images and JavaScript into
                    their pages.

User syncing default behavior If you don't tweak any of the settings described in this section, the default
behavior of Prebid.js is to wait 3 seconds after the auction ends, and then allow every adapter to drop up to
5 image-based user syncs.

## See

https://prebid.org/dev-docs/publisher-api-reference.html#setConfig-Configure-User-Syncing

## Properties

### aliasSyncEnabled?

> `readonly` `optional` **aliasSyncEnabled**: `boolean`

Enable/disable registered syncs for aliased adapters.
@default: `false`

***

### auctionDelay?

> `readonly` `optional` **auctionDelay**: `number`

Delay in milliseconds of the auction to retrieve user ids via the userId module before the auction starts.
Continues auction once all IDs are retrieved or delay times out. Does not apply to bid adapter user sync pixels.

Default: 0.

#### See

http://prebid.org/dev-docs/modules/userId.html

***

### enableOverride?

> `readonly` `optional` **enableOverride**: `boolean`

Enable/disable publisher to trigger user syncs by calling pbjs.triggerUserSyncs(). Default: false.

***

### encryptedSignalSources?

> `readonly` `optional` **encryptedSignalSources**: [`IEncryptedSignalSourcesConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/userSync/interfaces/IEncryptedSignalSourcesConfig.md)

Google now supports Encrypted Signals for Publishers(ESP), a program that allows publishers can explicitly
share encrypted signals on bid requests with third-party bidders. User ID modules now support code which will
register the signal sources and encrypted signal are created and is sent to GAM request in a3p parameter.
‘encryptedSignal’ configuration under userSync Module will help to configure signal sources.

#### See

 - https://docs.prebid.org/dev-docs/modules/userId.html#esp-configurations
 - https://support.google.com/admanager/answer/10488752?hl=en

***

### filterSettings?

> `readonly` `optional` **filterSettings**: [`IFilterSettingsConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/userSync/interfaces/IFilterSettingsConfig.md)

Configure lists of adapters to include or exclude their user syncing based on the pixel type (image/iframe).

***

### ppid?

> `readonly` `optional` **ppid**: [`EIDSource`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/userSync/type-aliases/EIDSource.md)

Publishers using Google AdManager may want to sync one of the identifiers as their Google PPID for frequency
capping or reporting. The PPID in GAM (which is unrelated to the PPID UserId Submodule) has strict rules;
refer to [Google AdManager documentation](https://support.google.com/admanager/answer/2880055?hl=en) for them.
Please note, Prebid uses a [GPT command](https://developers.google.com/publisher-tag/reference#googletag.PubAdsService) to sync identifiers
for publisher convenience. It doesn’t currently work for instream video requests, as Prebid typically interacts
with the player, which in turn may interact with IMA. IMA does have [a similar method](https://developers.google.com/interactive-media-ads/docs/sdks/html5/client-side/reference/js/google.ima.ImaSdkSettings#setPpid) as GPT, but IMA does not
gather this ID from GPT.

Must be a source from the `pbjs.getUserIdsAsEids()` array.

#### Example

```ts
`pubcid.org`
```

#### See

 - https://docs.prebid.org/dev-docs/modules/userId.html#basic-configuration
 - https://support.google.com/admanager/answer/2880055?hl=en

***

### syncDelay?

> `readonly` `optional` **syncDelay**: `number`

Delay in milliseconds for syncing after the auction ends. Default: 3000.

***

### syncEnabled?

> `readonly` `optional` **syncEnabled**: `boolean`

Enable/disable the user syncing feature. Default: true.

***

### syncsPerBidder?

> `readonly` `optional` **syncsPerBidder**: `number`

Number of registered syncs allowed per adapter. Default: 5. To allow all, set to 0.

#### Default

```ts
5
```

***

### userIds?

> `readonly` `optional` **userIds**: [`UserIdProvider`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/userSync/type-aliases/UserIdProvider.md)[]
