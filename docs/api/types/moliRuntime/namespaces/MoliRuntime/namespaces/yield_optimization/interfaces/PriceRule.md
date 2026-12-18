# Interface: PriceRule

> > `readonly` `optional` **floorprice**: `number`

## Properties

### floorprice?

The price ladder rung this rule selected, as a CPM in EUR.

Present for our own price models (`static`, `fixed`), where `upr_id` addresses a price
ladder rule in Google Ad Manager. Absent for Google-priced rules, where the per-query
price is Google's to decide and there is no rung of ours to report.

This is what A9 / Amazon TAM reads. An absent `floorprice` therefore means Amazon TAM
receives no floor for that ad unit, which is deliberate.

***

### main

> `readonly` **main**: `boolean`

`true` if this is the main group, which shouldn't be selected for testing.

If `false` as key-value can be applied to only select the test cohorts.

***

### model?

> `readonly` `optional` **model**: [`UprModel`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliRuntime/namespaces/MoliRuntime/namespaces/yield_optimization/type-aliases/UprModel.md)

The delivered model used to determine the price rule.

If none is provided `static` is used as a fallback.

#### See

UprModel for the meaning of each value

***

### pbFloor?

> `readonly` `optional` **pbFloor**: `number`

The header bidding floor CPM in EUR authored for this rule, if any.

The yield optimization backend owns this decision and sends the number; the ad tag does
not derive it from `model`. It takes precedence over `floorprice`, so a Google-priced
rule can carry a prebid floor without that floor being a price ladder rung.

Absent on every response from a server that predates it, which is why the chain falls
back to `floorprice`.

***

### priceRuleId

> `readonly` **priceRuleId**: `number`

Unique identifier for a pricing rule. This will be sent as a key_value `upr_id` per ad unit
and will trigger the matching unified pricing rule in Google Ad Manager.

The `upr_id` can be a unique id that is associated with a specific cpm or the cpm itself in cents.
The cpm in cents is used when "previous bid cpms" is enabled in the global auction context.
The cpm is then calculated based on previous bids on the position. In order to avoid a mapping of the calculated cpm and the corresponding unique id, the calculated cpm in cents is directly set as `upr_id`.
