# Interface: ISinglePageApp

> Publisher enabled the single page application mode.

## Extends

- [`IState`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliRuntime/namespaces/MoliRuntime/namespaces/state/interfaces/IState.md).`WithRuntimeConfiguration`.`WithConfiguration`.`WithModules`

## Properties

### config

> `readonly` **config**: [`MoliConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/interfaces/MoliConfig.md)

The configuration set either via `configure(...)` or provided

#### Inherited from

`WithConfiguration.config`

***

### href

> `readonly` **href**: `string`

the href of the page the last `requestAds()` call requested ads for. The ad tag checks that `requestAds()`
is only called once per href otherwise it will throw an error as `requestAds()` is only allowed
once per page. Refresh calls made after the user navigated away from it are queued for the next
`requestAds()` call.

***

### initialized

> `readonly` **initialized**: `Promise`\<[`MoliConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/interfaces/MoliConfig.md)\>

stores the information if the moli ad tag is configured yet

***

### modules

> `readonly` **modules**: readonly `IModule`[]

Contains the list of modules that need to be initialized

#### Inherited from

`WithModules.modules`

***

### nextRuntimeConfig

> `readonly` **nextRuntimeConfig**: [`MoliRuntimeConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliRuntime/namespaces/MoliRuntime/interfaces/MoliRuntimeConfig.md)

The single page app states require two runtime configurations. One for the current `requestAds()` cycle.
All `refreshAdSlot` calls require the current runtime configuration. However, `set*` and `add*`methods may be
called before the next `requestAds()` call and page navigation. Those values are persisted in this variable
and are used as soon as `requestAds()` is successfully invoked.

***

### runtimeConfig

> `readonly` **runtimeConfig**: [`MoliRuntimeConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliRuntime/namespaces/MoliRuntime/interfaces/MoliRuntimeConfig.md)

Changeable configuration if other settings have been pushed into the que.
This configuration is mutable by definition.

#### Inherited from

`WithRuntimeConfiguration.runtimeConfig`

***

### state

> `readonly` **state**: `"spa-finished"` \| `"spa-requestAds"`

#### Overrides

[`IState`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliRuntime/namespaces/MoliRuntime/namespaces/state/interfaces/IState.md).[`state`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliRuntime/namespaces/MoliRuntime/namespaces/state/interfaces/IState.md#state)
