# Interface: SinglePageAppCleanupConfigSelected

> This cleanup configuration allows publishers to select which ad slots should not be destroyed
> on navigation. Currently only the `excluded` option is supported, which means that all ad slots
> are destroyed on navigation, except the ones listed in `slotIds`.

## Use cases

There are a couple of use cases for this setting.

### Static out-of-content ad slots

Sidebars or sticky footers that are always present are handled by the regular ad reload.
Especially if the user navigates a lot on the page, e.g. swiping through images or profiles,
this leads to a better user experience and advertiser performance as ad refreshing is less frequent.

### Render on navigation slots like interstitials

Certain slots are rendered on navigation, e.g. interstitials that are shown on navigation.
Those slots should not be destroyed on navigation, to be able to render them properly.

## Properties

### slotIds

> `readonly` **slotIds**: `string`[]

A list of ad slot IDs that should not be destroyed on navigation.

***

### slots

> `readonly` **slots**: `"excluded"`

excluded: a list of ad slots that should not be destroyed on navigation.

Note: This might be extended the future to support including only certain slots.
