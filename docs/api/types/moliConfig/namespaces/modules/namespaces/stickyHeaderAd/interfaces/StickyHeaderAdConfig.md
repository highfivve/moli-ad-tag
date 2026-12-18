# Interface: StickyHeaderAdConfig

> - [`IModuleConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/interfaces/IModuleConfig.md)

## Extends

## Properties

### destroySlot?

> `readonly` `optional` **destroySlot**: `boolean`

If set to `true` this will additional remove the entire ad slot from the DOM
and not just `googletag.destorySlots([slot])`

***

### disallowedAdvertiserIds

> `readonly` **disallowedAdvertiserIds**: `number`[]

Disable rendering the footer ad format for certain advertisers by specifying them here.
Most of the time you would use this for partners who ship their own special format or behaviour.

***

### enabled

> `readonly` **enabled**: `boolean`

If set to true the module will be enabled.

#### Inherited from

[`IModuleConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/interfaces/IModuleConfig.md).[`enabled`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/interfaces/IModuleConfig.md#enabled)

***

### fadeOutClassName

> `readonly` **fadeOutClassName**: `string`

The class name, which triggers the fade out transition

***

### fadeOutTrigger

> `readonly` **fadeOutTrigger**: `false` \| [`StickyHeaderFadeOutConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/stickyHeaderAd/type-aliases/StickyHeaderFadeOutConfig.md)

By default, the first content position will be used; content_1 if available, or else content_2 and so on.
As soon as the ad slot is visible, the header ad slot will receive the `fadeOutClassName` class.

Ad tags may customize this:

- no content slots available
- hide earlier based on another element

If `false` is specified, not intersection observer will be registered and the ad slot is always visible.
It's only recommended to use this, if there's no mobile sticky ad slot.

***

### headerAdDomId

> `readonly` **headerAdDomId**: `string`

References the ad slot in the moli config

***

### labelCondition?

> `readonly` `optional` **labelCondition**: `LabelCondition`

Optional configuration to activate the module only if the specific label conditions are met.

#### Inherited from

[`IModuleConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/interfaces/IModuleConfig.md).[`labelCondition`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/interfaces/IModuleConfig.md#labelcondition)

***

### minVisibleDurationMs?

> `readonly` `optional` **minVisibleDurationMs**: `number`

If set, setting css classes will be delayed by the amount of milliseconds
specified here.

If `waitForRendering` is set to `true`, the timer starts after the ad has
been rendered.

***

### navbarConfig?

> `readonly` `optional` **navbarConfig**: `object`

Optional configuration for publishers that have a navbar that hides on scroll or is not sticky.
If set, the ad slot will receive the `navbarHiddenClassName` class when the navbar is hidden.

#### navbarHiddenClassName?

> `readonly` `optional` **navbarHiddenClassName**: `string`

the class name that will be added to the ad slot when the navbar is hidden
If not provided a default will be used, which matches the CSS styling provided in this
project.

##### Default

```ts
'.h5v-header-ad--navbarHidden'
```

#### selector

> `readonly` **selector**: `string`

how to find the navbar element
