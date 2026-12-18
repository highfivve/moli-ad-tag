# Type Alias: InlineAiPlacementTarget

> > **InlineAiPlacementTarget**: `object`

Where and how large a targeted placement renders. Exactly one of `containerId`,
`selector`, or `dynamic` should be set; the plain string shorthand on
[InlineAiPlacementTargetOrId](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/inlineAi/type-aliases/InlineAiPlacementTargetOrId.md) is equivalent to `{ containerId }`.

## Type declaration

### breakpoints?

> `readonly` `optional` **breakpoints**: [`InlineAiBreakpoint`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/inlineAi/type-aliases/InlineAiBreakpoint.md)[]

The placement only renders when at least one entry matches the current viewport.

### containerId?

> `readonly` `optional` **containerId**: `string`

### dynamic?

> `readonly` `optional` **dynamic**: [`InlineAiDynamicTarget`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/inlineAi/type-aliases/InlineAiDynamicTarget.md)

### height?

> `readonly` `optional` **height**: `string`

### location?

> `readonly` `optional` **location**: [`InlineAiInjectionLocation`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/inlineAi/type-aliases/InlineAiInjectionLocation.md)

### maxHeight?

> `readonly` `optional` **maxHeight**: `string`

### maxWidth?

> `readonly` `optional` **maxWidth**: `string`

### selector?

> `readonly` `optional` **selector**: `string`

### width?

> `readonly` `optional` **width**: `string`
