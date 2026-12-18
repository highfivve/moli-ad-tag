# Interface: IError

> Moli has finished loading.

## Extends

- [`IState`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliRuntime/namespaces/MoliRuntime/namespaces/state/interfaces/IState.md).`WithRuntimeConfiguration`.`WithModules`.`WithConfiguration`

## Properties

### config

> `readonly` **config**: [`MoliConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/interfaces/MoliConfig.md)

The configuration set either via `configure(...)` or provided

#### Inherited from

`WithConfiguration.config`

***

### error

> `readonly` **error**: `any`

the error. Should  be readable for a key accounter and a techi.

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

> `readonly` **state**: `"error"`

#### Overrides

[`IState`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliRuntime/namespaces/MoliRuntime/namespaces/state/interfaces/IState.md).[`state`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliRuntime/namespaces/MoliRuntime/namespaces/state/interfaces/IState.md#state)
