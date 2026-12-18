# Type Alias: InlineAiDynamicTarget

> > **InlineAiDynamicTarget**: `object`

Tag-name-plus-attribute matcher for targeting elements without a stable id or class.

## Type declaration

### attributeName?

> `readonly` `optional` **attributeName**: `string`

Omit to match any element with the given tag name.

### attributeValue?

> `readonly` `optional` **attributeValue**: `string`

Required when `attributeName` is set. Exact match, not a substring match.

### elementIndex?

> `readonly` `optional` **elementIndex**: `number`

Selects the Nth match (0-indexed). Defaults to `0`.

### tagName

> `readonly` **tagName**: `string`

The only required field - e.g. `'div'`, `'article'`.
