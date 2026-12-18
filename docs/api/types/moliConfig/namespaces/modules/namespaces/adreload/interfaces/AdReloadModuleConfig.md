# Interface: AdReloadModuleConfig

> - [`IModuleConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/interfaces/IModuleConfig.md)

## Extends

## Properties

### disableAdVisibilityChecks?

> `optional` **disableAdVisibilityChecks**: `boolean`

Enable reloading ads that are not in viewport. It is not advised to use this option.
Impressions are usually only counted on ads that have been 50% visible and it's generally not
very user-centric to load stuff that is out of viewport.

***

### enabled

> `readonly` **enabled**: `boolean`

If set to true the module will be enabled.

#### Inherited from

[`IModuleConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/interfaces/IModuleConfig.md).[`enabled`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/interfaces/IModuleConfig.md#enabled)

***

### excludeAdSlotDomIds

> **excludeAdSlotDomIds**: `string`[]

Ad slots that should never be reloaded

***

### excludeOrderIds

> **excludeOrderIds**: `number`[]

Exclude list for orders that are eligible to be reloaded.

***

### includeAdvertiserIds

> **includeAdvertiserIds**: `number`[]

Include list for advertisers that are eligible to be reloaded.
The id can be obtained from your google ad manager in the admin/company section.

***

### includeOrderIds

> **includeOrderIds**: `number`[]

Include list for orders that are eligible to be reloaded.

***

### includeYieldGroupIds

> **includeYieldGroupIds**: `number`[]

Include list for yield group ids that are eligible to be reloaded.
The id can be obtained from your google ad manager in the yield_group/list section.

***

### labelCondition?

> `readonly` `optional` **labelCondition**: `LabelCondition`

Optional configuration to activate the module only if the specific label conditions are met.

#### Inherited from

[`IModuleConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/interfaces/IModuleConfig.md).[`labelCondition`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/interfaces/IModuleConfig.md#labelcondition)

***

### optimizeClsScoreDomIds

> **optimizeClsScoreDomIds**: `string`[]

Ad slots that have an influence on content positioning should be included here. The ad reload
module will make sure that reloading these slots will not negatively impact CLS scores.

#### See

https://web.dev/cls/

***

### refreshIntervalMs?

> `optional` **refreshIntervalMs**: `number`

Time an ad must be visible before it can be reloaded.

***

### refreshIntervalMsOverrides?

> `optional` **refreshIntervalMsOverrides**: [`RefreshIntervalOverrides`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/adreload/type-aliases/RefreshIntervalOverrides.md)

Configures an override for the default refresh interval configured in
`refreshIntervalMs` per ad slot.

Supports either a plain number (`slot -> interval`) or an object with
a slot default and optional bidder specific overrides.

***

### userActivityLevelControl?

> `optional` **userActivityLevelControl**: [`UserActivityLevelControl`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/adreload/type-aliases/UserActivityLevelControl.md)

Configure what defines a user as active / inactive.

***

### viewabilityOverrides?

> `optional` **viewabilityOverrides**: [`ViewabilityOverrides`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/adreload/type-aliases/ViewabilityOverrides.md)

Overrides the default viewability measurement with a custom target DOM element.

This can be used to measure viewability of an ad slot that is not using the default ad slot
div container, but creates a separate container on the page. This is the case for certain
special ad formats like seedtag's or GumGum's inScreen, YOCs mystery scroller and similar mobile
sticky formats.

It can also be used to measure viewability for ad skin formats to apply ad reload accordingly.
