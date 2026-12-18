# Interface: IActivityRule\<Param\>

> • **Param**

## Type Parameters

## Properties

### allow?

> `readonly` `optional` **allow**: `boolean`

Whether the activity should be allowed when this rule applies.

#### Efault

is true

***

### condition()?

> `readonly` `optional` **condition**: (`param`) => `boolean`

Condition function to use for this rule; the rule applies only if this returns true.
Receives a single object that contains activity parameters as input.
If omitted, the rule always applies.

#### Parameters

• **param**: `Param` & [`IActivityRuleDefaultParams`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/activitycontrols/interfaces/IActivityRuleDefaultParams.md)

#### Returns

`boolean`

***

### priority?

> `readonly` `optional` **priority**: `number`

Priority of this rule compared to other rules; a lower number means
higher priority. See note on rule priority below.

#### Default

```ts
is 1
```
