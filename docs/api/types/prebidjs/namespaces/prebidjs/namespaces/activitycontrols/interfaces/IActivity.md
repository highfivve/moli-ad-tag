# Interface: IActivity\<Param\>

> • **Param** = `object`

## Type Parameters

## Properties

### default?

> `readonly` `optional` **default**: `boolean`

Whether the activity should be allowed if no other rule applies.

#### Efault

is true.

***

### rules

> `readonly` **rules**: [`IActivityRule`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/activitycontrols/interfaces/IActivityRule.md)\<`Param`\>[]

`Rules` is an array of objects that a publisher can construct to provide fine-grained control over a given activity.
For instance, you could set up a series of rules that says:

- Amongst the bid adapters, BidderA is always allowed to receive user first-party data
- Always let analytics adapters receive user first-party data
- Otherwise, let the active privacy modules decide
- if they refuse to decide, then the overall default is to allow the transmitting of user first-party data
