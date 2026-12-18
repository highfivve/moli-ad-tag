# yield-optimization

> This module allows you to apply floor prices to all supporting bidders and setting
> a unified pricing rule for GAM.

# Yield Optimization

## Requirements

- Unified pricing rules setup in GAM
- Server providing the yield configuration

## Integration

In your `index.ts` import the generic-skin module and register it.

### Dynamic optimization

This requires an endpoint that provides the yield config.

```javascript
import { YieldOptimization } from '@highfivve/module-yield-optimization'

moli.registerModule(new YieldOptimization({
  provider: 'dynamic',
  configEndpoint: 'https://yield.h5v.eu/config/gutefrage'
}, window));
```

### Static

For local testing or base settings you can define static rules.

```javascript
import { YieldOptimization } from '@highfivve/module-yield-optimization'

moli.registerModule(new YieldOptimization({
  provider: 'static',
  config: {
    rules: {
      'ad-unit-dom-id-1': {
        priceRuleId: 123,
        floorpirce: 0.1,
        main: true
      }
    }
  }
}, window));
```

### Header bidding floors

The yield optimization backend decides which price rules produce a header bidding floor and
sends the answer; there is nothing to configure here. A price rule carries

- `floorprice` — the price ladder rung, present for our own `static` and `fixed` models and
  absent for Google-priced ones, and
- `pbFloor` — the header bidding floor authored for the rule, if any.

The module hands prebid `pbFloor ?? floorprice`. A rule carrying neither produces no floors
block at all, which is not the same as a floor of `0`.

A9 / Amazon TAM reads `floorprice` directly, so a Google-priced ad unit sends it no floor.

### None

If you want to turn off the optimization you can also provide `none`

```javascript
import { YieldOptimization } from '@highfivve/module-yield-optimization'

moli.registerModule(new YieldOptimization({  provider: 'none'}, window));
```

## Functions

### YieldOptimization()

> **YieldOptimization**(`testYieldOptimizationService`?): `IModule`

== Yield Optimization ==

The systems is designed to work with Google Ad Managers _Unified Pricing Rules_. The general idea is that
key values are being used to target specific pricing rules per ad unit. The configuration when a pricing rule
should be applied can be fetched from an external system to allow dynamic floor price optimizations.

#### Parameters

• **testYieldOptimizationService?**: `YieldOptimizationService`

#### Returns

`IModule`

#### See

https://support.google.com/admanager/answer/9298008?hl=en
