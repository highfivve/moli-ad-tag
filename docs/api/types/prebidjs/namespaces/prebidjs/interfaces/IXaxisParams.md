# Interface: IXaxisParams

> > `readonly` `optional` **keywords**: [`IAppNexusASTKeyword`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IAppNexusASTKeyword.md)

## Properties

### keywords?

A set of key-value pairs applied to all ad slots on the page.
Mapped to query string segments for buy-side targeting.

**Example:**

```js
keywords: { genre: ['rock', 'pop'] }
```

***

### placementId

> `readonly` **placementId**: `string`

placement id

***

### reserve?

> `readonly` `optional` **reserve**: `number`

Sets a floor price for the bid that is returned.
