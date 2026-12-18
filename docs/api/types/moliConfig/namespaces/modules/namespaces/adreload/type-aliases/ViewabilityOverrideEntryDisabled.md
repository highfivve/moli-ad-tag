# Type Alias: ViewabilityOverrideEntryDisabled

> > **ViewabilityOverrideEntryDisabled**: [`ViewabilityOverrideEntryBase`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/adreload/type-aliases/ViewabilityOverrideEntryBase.md) & `object`

## Type declaration

### disableAllAdVisibilityChecks

> **disableAllAdVisibilityChecks**: `boolean`

Enable reloading ads that are not in viewport without any restrictions.

It is not advised to use this option. Impressions are usually only counted on ads that
have been 50% visible, and it's generally not very user-centric to load stuff that is out
of viewport.

Set this to false and provide additional configuration options to restrict the unconditional
ad reload to certain advertisers.

### disabledAdVisibilityCheckAdvertiserIds?

> `optional` **disabledAdVisibilityCheckAdvertiserIds**: `number`[]

An optional list of advertisers that are allowed to be reloaded, but no additional ad visibility check is performed.
 This is necessary for special formats that may take a bit of time to render and the DOM elements are not yet ready,
 when the IntersectionObserver is about to be configured.

### variant

> **variant**: `"disabled"`

Enable reloading ads that are not in viewport. It is not advised to use this option.
Impressions are usually only counted on ads that have been 50% visible, and it's generally not
very user-centric to load stuff that is out of viewport.
