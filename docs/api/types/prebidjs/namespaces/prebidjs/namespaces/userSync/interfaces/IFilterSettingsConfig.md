# Interface: IFilterSettingsConfig

> > `readonly` `optional` **all**: [`IFilterSetting`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/userSync/interfaces/IFilterSetting.md)

## Properties

### all?

From the documentation:
If you want to apply the same bidder inclusion/exclusion rules for both types of sync pixels,
you can use the all object instead specifying both image and iframe objects like so

***

### iframe?

> `readonly` `optional` **iframe**: [`IFilterSetting`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/userSync/interfaces/IFilterSetting.md)

Allow iframe-based syncs (the presence of a valid filterSettings.iframe object automatically enables iframe type user-syncing).

Note - iframe-based syncing is disabled by default.

***

### image?

> `readonly` `optional` **image**: [`IFilterSetting`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/userSync/interfaces/IFilterSetting.md)

Image-based syncing is enabled by default; it can be disabled by excluding all/certain bidders via the filterSettings object.
