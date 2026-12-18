# Interface: IConfiantDataProviderModule

> Confiant’s module provides comprehensive detection of security, quality, and privacy threats across your ad stack.
> Confiant is the industry leader in real-time detecting and blocking of bad ads when it comes to protecting
> your users and brand reputation.

## See

https://docs.prebid.org/dev-docs/modules/confiantRtdProvider.html

## Extends

- [`IDataProvider`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/realtimedata/interfaces/IDataProvider.md)

## Properties

### name

> `readonly` **name**: `"confiant"`

***

### params

> `readonly` **params**: `object`

#### prebidExcludeBidders?

> `readonly` `optional` **prebidExcludeBidders**: `string`

comma separated list of bidders to exclude from Confiant's prebid.js integration

#### prebidNameSpace?

> `readonly` `optional` **prebidNameSpace**: `string`

namespace for prebid.js integration

#### propertyId

> `readonly` **propertyId**: `string`

#### shouldEmitBillableEvent?

> `readonly` `optional` **shouldEmitBillableEvent**: `boolean`

upon being set to true enables firing of the BillableEvent upon Confiant's impression scanning

***

### waitForIt

> `readonly` **waitForIt**: `boolean`

Setting this value to true flags this RTD module as “important” enough to wait the full auction delay period.
Once all such RTD modules have returned, the auction will proceed even if there are other RTD modules that have not yet responded.

#### Default

`false`

#### Inherited from

[`IDataProvider`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/realtimedata/interfaces/IDataProvider.md).[`waitForIt`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/realtimedata/interfaces/IDataProvider.md#waitforit)
