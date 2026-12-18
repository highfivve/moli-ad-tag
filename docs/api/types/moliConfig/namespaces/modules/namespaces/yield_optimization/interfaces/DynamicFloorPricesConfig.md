# Interface: DynamicFloorPricesConfig

> > `readonly` `optional` **maxPriceRuleInCents**: `number`

## Properties

### maxPriceRuleInCents?

The maximum price rule in cents that is configured in GAM (at the moment 5 Cents).

***

### minPriceRuleInCents?

> `readonly` `optional` **minPriceRuleInCents**: `number`

The maximum price rule in cents that is configured in GAM (at the moment 500 Cents).

***

### roundingStepsInCents

> `readonly` **roundingStepsInCents**: `number`

The calculated floor price will be rounded down according to the configured steps in cents.
E.g. if the floor price is 0.46 and the roundingStepsInCents is 5, the floor price will be 0.45.

***

### strategy

> `readonly` **strategy**: [`DynamicFloorPriceStrategy`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/yield_optimization/type-aliases/DynamicFloorPriceStrategy.md)
