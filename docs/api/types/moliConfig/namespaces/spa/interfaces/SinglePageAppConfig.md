# Interface: SinglePageAppConfig

> Additional configuration for single page application publishers.

## Properties

### cleanup?

> `readonly` `optional` **cleanup**: [`SinglePageAppCleanupConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/spa/type-aliases/SinglePageAppCleanupConfig.md)

Defines the cleanup behaviour on navigation.

***

### ~~destroyAllAdSlots?~~

> `readonly` `optional` **destroyAllAdSlots**: `boolean`

If set to `false`, `requestAds` will not destroy all existing ad slots,
but only the ones being requested.

Use with caution and test properly.

## Use cases

This setting can be used for publishers that have more "static" ad slots, like
mobile sticky, footer ad or skyscraper that should not be destroyed on every page navigation
and that have users that navigation a lot on the page, e.g. swiping through images or profiles.
With this setting the more persistent ad slots are refreshed through ad reload or timed by the
publisher, while other content positions are refreshed on navigation.

#### Default

```ts
true
```

#### Deprecated

use the cleanup configuration instead.

***

### enabled

> `readonly` **enabled**: `boolean`

Set to true if this publisher has a single page application.

***

### validateLocation

> `readonly` **validateLocation**: `"href"` \| `"path"` \| `"none"`

If set to `href`
- the ad tag will only allow one `requestAds` call per `href`
- requires `moli.requestAds()` to be called once per page, otherwise `moli.refreshAdSlot` will queue calls

All available options are:
- `href` - the ad tag will only allow one `requestAds` call per `href`
- `path` - the ad tag will only allow one `requestAds` call per `path`
- `none` - the ad tag will allow multiple `requestAds` calls

## Use cases

The default is `true` to ensure that subsequent `refreshAdSlot` calls are queued and not executed, if the URL
has already changed. This ensures that the `requestAds()` call has cleaned up all ad slots and state before
loading new ones.

However, there are publishers that change the URL, e.g. for putting filter settings into the query and do not
call `moli.requestAds()`, because that's not a page change.

#### Default

```ts
true
```
