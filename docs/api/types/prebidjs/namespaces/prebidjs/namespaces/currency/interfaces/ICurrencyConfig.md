# Interface: ICurrencyConfig

> > `readonly` **adServerCurrency**: [`ICurrency`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/currency/type-aliases/ICurrency.md)

## Properties

### adServerCurrency

ISO 4217 3-letter currency code.
If this value is present, the currency conversion feature is activated.

***

### bidderCurrencyDefault?

> `readonly` `optional` **bidderCurrencyDefault**: [`IBidderCurrencyDefault`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/currency/type-aliases/IBidderCurrencyDefault.md)

configure bidder specific currencies.

SSPs that make use of this feature
- Visx
- ...

***

### defaultRates

> `readonly` **defaultRates**: `object`

An optional parameter that defines a default rate that can be used
if the currency file cannot be loaded.
This option isn't used when the rates parameter is supplied.

Prebid hosts a conversion file here: https://currency.prebid.org/latest.json

#### USD

> **USD**: `object`

#### USD.EUR

> **EUR**: `number`

***

### granularityMultiplier

> `readonly` **granularityMultiplier**: `1`

How much to scale the price granularity calculations. Defaults to 1.
Note: The multiplier may not make sense for markets
where the currency value is close to USD, e.g. GBP and EUR.
In those scenarios, just leave the granularityMultiplier at 1.
