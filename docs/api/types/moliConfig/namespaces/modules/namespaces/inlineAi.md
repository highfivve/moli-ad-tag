# inlineAi

> Loads the [Inline AI](https://getinline.tech) widget SDK and drives its placement rendering
> via the SDK's own command queue (`window.InlineAI.cmd`), gated on TCF Purpose 1 consent.

## Inline AI

## See

docs/adr/0010-inline-ai-placement-mode-scoping-via-labels.md for why per-placement mode
     scoping reuses LabelCondition instead of a bespoke `modes` field.

## Index

### Interfaces

- [InlineAiModuleConfig](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/inlineAi/interfaces/InlineAiModuleConfig.md)

### Type Aliases

- [InlineAiBasicEmbedPlacementConfig](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/inlineAi/type-aliases/InlineAiBasicEmbedPlacementConfig.md)
- [InlineAiBreakpoint](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/inlineAi/type-aliases/InlineAiBreakpoint.md)
- [InlineAiDynamicTarget](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/inlineAi/type-aliases/InlineAiDynamicTarget.md)
- [InlineAiFabHorizontalPosition](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/inlineAi/type-aliases/InlineAiFabHorizontalPosition.md)
- [InlineAiFabPosition](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/inlineAi/type-aliases/InlineAiFabPosition.md)
- [InlineAiInjectionLocation](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/inlineAi/type-aliases/InlineAiInjectionLocation.md)
- [InlineAiInjectionStrategy](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/inlineAi/type-aliases/InlineAiInjectionStrategy.md)
- [InlineAiInputShape](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/inlineAi/type-aliases/InlineAiInputShape.md)
- [InlineAiIntegrationMode](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/inlineAi/type-aliases/InlineAiIntegrationMode.md)
- [InlineAiKeyTakeawaysPlacementConfig](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/inlineAi/type-aliases/InlineAiKeyTakeawaysPlacementConfig.md)
- [InlineAiOpenOverlayOn](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/inlineAi/type-aliases/InlineAiOpenOverlayOn.md)
- [InlineAiOverlayBreakpoint](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/inlineAi/type-aliases/InlineAiOverlayBreakpoint.md)
- [InlineAiOverlayType](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/inlineAi/type-aliases/InlineAiOverlayType.md)
- [InlineAiPlacementConfig](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/inlineAi/type-aliases/InlineAiPlacementConfig.md)
- [InlineAiPlacementConfigBase](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/inlineAi/type-aliases/InlineAiPlacementConfigBase.md)
- [InlineAiPlacementTarget](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/inlineAi/type-aliases/InlineAiPlacementTarget.md)
- [InlineAiPlacementTargetOrId](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/inlineAi/type-aliases/InlineAiPlacementTargetOrId.md)
- [InlineAiSearchEmbedOptions](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/inlineAi/type-aliases/InlineAiSearchEmbedOptions.md)
- [InlineAiSearchEmbedPlacementConfig](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/inlineAi/type-aliases/InlineAiSearchEmbedPlacementConfig.md)
- [InlineAiSearchFabOptions](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/inlineAi/type-aliases/InlineAiSearchFabOptions.md)
- [InlineAiSearchFabPlacementConfig](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/inlineAi/type-aliases/InlineAiSearchFabPlacementConfig.md)
- [InlineAiSearchIconOptions](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/inlineAi/type-aliases/InlineAiSearchIconOptions.md)
- [InlineAiSearchIconPlacementConfig](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/inlineAi/type-aliases/InlineAiSearchIconPlacementConfig.md)
- [InlineAiSearchOverlayOptions](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/inlineAi/type-aliases/InlineAiSearchOverlayOptions.md)
- [InlineAiSingleQuestionPlacementConfig](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/inlineAi/type-aliases/InlineAiSingleQuestionPlacementConfig.md)
- [InlineAiSingleQuestionTarget](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/inlineAi/type-aliases/InlineAiSingleQuestionTarget.md)
- [InlineAiSuggestedQuestionsMode](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/inlineAi/type-aliases/InlineAiSuggestedQuestionsMode.md)
- [InlineAiTypographySource](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/inlineAi/type-aliases/InlineAiTypographySource.md)
- [InlineAiWidgetPlacementConfig](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/inlineAi/type-aliases/InlineAiWidgetPlacementConfig.md)
