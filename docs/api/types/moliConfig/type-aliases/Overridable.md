# Type Alias: Overridable\<C\>

> > **Overridable**\<`C`\>: `C` & `object`

## Label-conditioned config overrides

Wraps a configuration `C` so a publisher can provide a default configuration plus an ordered list
of label-conditioned `overrides`. At the first ad request the active labels select the **first
matching** override, whose `config` **fully replaces** the default (no field-by-field merge). If no
override matches, the default is used.

This wrapper is shared by two concepts: module configs (`modules.ModulesConfig`) and the
first-level features of the Global Auction Context (`auction.GlobalAuctionContextConfig`).

The override selector (`labelAll` / `labelAny` / `labelNone`) picks *which* config. For modules it
is orthogonal to the module activation gate (`labelCondition`); auction features have no separate
activation gate, so an override `config` with `enabled: false` is the only way to disable a feature
for its labels.

Override selection runs once, at configure / initialize time. SPA navigations do not re-resolve it;
the configuration is fixed for the page lifetime. Implementations never see `overrides` — they
receive an already-resolved configuration.

The override `config` is the bare config `C`, which has no `overrides` field, so nesting overrides
is structurally impossible.

## Type declaration

### overrides?

> `readonly` `optional` **overrides**: `ReadonlyArray`\<`LabelCondition` & `object`\>

Ordered list of label-conditioned configuration overrides. The first entry whose label
condition matches the active labels fully replaces the default configuration. If none match,
the default configuration is used.

## Type Parameters

• **C**

## Example

```js
// adReload runs with a 30s interval by default, but only 60s on the "article" label
adReload: {
  enabled: true,
  refreshInterval: 30000,
  overrides: [
    {
      labelAll: ['article'],
      config: { enabled: true, refreshInterval: 60000 }
    },
    {
      labelAny: ['no-reload'],
      config: { enabled: false }
    }
  ]
}
```
