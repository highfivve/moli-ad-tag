# Interface: InlineAiModuleConfig

> - [`IModuleConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/interfaces/IModuleConfig.md)

## Extends

## Properties

### enabled

> `readonly` **enabled**: `boolean`

If set to true the module will be enabled.

#### Inherited from

[`IModuleConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/interfaces/IModuleConfig.md).[`enabled`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/interfaces/IModuleConfig.md#enabled)

***

### labelCondition?

> `readonly` `optional` **labelCondition**: `LabelCondition`

Optional configuration to activate the module only if the specific label conditions are met.

#### Inherited from

[`IModuleConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/interfaces/IModuleConfig.md).[`labelCondition`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/interfaces/IModuleConfig.md#labelcondition)

***

### mode

> `readonly` **mode**: [`InlineAiIntegrationMode`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/inlineAi/type-aliases/InlineAiIntegrationMode.md)

See CONTEXT.md glossary entry "Inline AI Integration Mode" for what each mode pushes
onto the InlineAI command queue.

***

### placements?

> `readonly` `optional` **placements**: [`InlineAiPlacementConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/inlineAi/type-aliases/InlineAiPlacementConfig.md)[]

Ignored entirely in `auto` mode - the InlineAI dashboard owns all rendering then.

***

### publisherId

> `readonly` **publisherId**: `string`

***

### scriptUrl

> `readonly` **scriptUrl**: `string`

URL of the InlineAI SDK script. The module appends `?key={publisherId}`.
