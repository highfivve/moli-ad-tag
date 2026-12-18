# Type Alias: ViewabilityOverrides

> > **ViewabilityOverrides**: `object`

Viewability is measured by gpt visibility events or a separate IntersectionObserver.

This configuration object allows to provide a CSS selector to check for visibility.
If set and available in the DOM it will be used to check for visibility with an IntersectionObserver.
Otherwise, the configured default behavior will be used.

A record in this overrides object is a mapping of a slot's DOM id to the override
configuration - either a single entry, or an ordered list of entries. For a list, the
first entry whose `conditions` matches the slot's live Format Targeting Value - or that
has no `conditions` at all - wins outright; entries are never merged. If nothing matches,
the slot's own div is monitored instead.

## Index Signature

 \[`slotDomId`: `string`\]: [`ViewabilityOverrideEntry`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/adreload/type-aliases/ViewabilityOverrideEntry.md) \| [`ViewabilityOverrideEntry`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/adreload/type-aliases/ViewabilityOverrideEntry.md)[] \| `undefined`
