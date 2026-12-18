# Type Alias: InlineAiPlacementConfigBase

> > **InlineAiPlacementConfigBase**: `object`

Fields shared by every placement, regardless of type.

## Type declaration

### labelCondition?

> `readonly` `optional` **labelCondition**: `LabelCondition`

Scopes this placement to a subset of the ad pipeline's active labels. To scope a
placement to one [InlineAiIntegrationMode](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/inlineAi/type-aliases/InlineAiIntegrationMode.md), set up the mode name as a static
label in the highfivve portal and reference it here (e.g. `{ labelAll: ['hybrid'] }`).
Only consulted in `programmatic`/`hybrid` mode - never in `auto`.

### name

> `readonly` **name**: `string`

Our own free-form log/debug identifier for this placement - distinct from moli's
`domId`, since a placement's DOM target is the separate `target` field below.
