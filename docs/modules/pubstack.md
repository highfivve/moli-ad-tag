# pubstack

> Pubstack is an Ad Analytics provider, which focuses on Prebid and Google AdExchange.

# [Pubstack](https://pubstack.io/)

## Integration

In your `index.ts` import pubstack and register the module.

```js
import { Pubstack } from '@highfivve/module-pubstack';
moli.registerModule(new Pubstack({
  tagId: 'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx'
}, window));
```

## Resources

- [Documentation](https://pubstack.freshdesk.com/support/home)

## Functions

### createPubstack()

> **createPubstack**(): `IModule`

## Pubstack Analytics

Provides analytics for prebid, adx and hopefully more.

#### Returns

`IModule`

#### See

https://pubstack.io
