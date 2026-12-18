# Interface: IRequestAds

> Moli should be initialized. This can only be done from the "configured" state.

If moli is in the "configurable" state, the `initialize` flag will be set to true
and moli is initialized once it's configured.

## Extends

- [`IState`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliRuntime/namespaces/MoliRuntime/namespaces/state/interfaces/IState.md).`WithRuntimeConfiguration`.`WithConfiguration`.`WithModules`

## Properties

### config

> `readonly` **config**: [`MoliConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/interfaces/MoliConfig.md)

The configuration set either via `configure(...)` or provided

#### Inherited from

`WithConfiguration.config`

***

### modules

> `readonly` **modules**: readonly `IModule`[]

Contains the list of modules that need to be initialized

#### Inherited from

`WithModules.modules`

***

### runtimeConfig

> `readonly` **runtimeConfig**: [`MoliRuntimeConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliRuntime/namespaces/MoliRuntime/interfaces/MoliRuntimeConfig.md)

Changeable configuration if other settings have been pushed into the que.
This configuration is mutable by definition.

#### Inherited from

`WithRuntimeConfiguration.runtimeConfig`

***

### state

> `readonly` **state**: `"requestAds"`

#### Overrides

[`IState`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliRuntime/namespaces/MoliRuntime/namespaces/state/interfaces/IState.md).[`state`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliRuntime/namespaces/MoliRuntime/namespaces/state/interfaces/IState.md#state)
