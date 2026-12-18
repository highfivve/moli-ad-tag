# Interface: SizeConfigEntry\<Label\>

> Configure sizes based on media queries for a single `IAdSlot`.

## SizeConfig entry

This is the most complex part of a publisher ad tag setup. The size config defines

- if an ad slot is loaded
- what sizes are requested

This slot only supports the `mediaQuery` and `sizesSupported` property.
`labels` can only be defined globally as these can and should always be unique,
while the `sizesSupported` may overlap due to overlapping media queries.

Example for overlapping configuration:

```typescript
[{
  // mobile devices support a medium rectangle
  mediaQuery: (max-width: 767px),
  sizesSupported: [[300,250]]
}, {
  // desktop sidebar supports medium rectangle
  mediaQuery: (min-width: 768px),g
  sizesSupported: [[300,250]]
}]<
```

This result in `[[300,250]]` being always supported, which may not be something you want.

### Using labels

If you have the same slot on different page types with a different layout you can differentation size configs
via two properites

- `labelAll` - all labels need to be present if this size config should be applied
- `labelNone` - none of the labels must be present if this size config should be applied

```typescript
[{
  // mobile devices support a medium rectangle
  mediaQuery: (max-width: 767px),
  labelAll: ['homepage'],
  sizesSupported: [[728,90]]
}, {
  // desktop sidebar supports medium rectangle
  mediaQuery: (min-width: 768px)
  labelNone: ['homepage']
  sizesSupported: [[728,90], [900,250]]
}]
```

## Prebid API

The API is identical to the Prebid size config feature. However, we do not pass the
size config down to prebid as we already apply the logic at a higher level. We only
pass the `labels` to the`requestBids({ labels })` call. Sizes are already filtered.

## See

 - [Configure-Responsive-Ads](https://prebid.org/dev-docs/publisher-api-reference.html#setConfig-Configure-Responsive-Ads)
 - [Conditional Ad Units](https://prebid.org/dev-docs/conditional-ad-units.html)
 - [Size Mapping](https://prebid.org/dev-docs/examples/size-mapping.html)
 - [requestBids with labels](https://prebid.org/dev-docs/publisher-api-reference.html#module_pbjs.requestBids)

## Type Parameters

• **Label** = `string`

## Properties

### labelAll?

> `readonly` `optional` **labelAll**: `Label`[]

optional array of labels. All labels must be present if the sizes should be applied

***

### labelNone?

> `readonly` `optional` **labelNone**: `Label`[]

optional array of labels. All labels must **not** be present if the sizes should be applied

***

### mediaQuery

> `readonly` **mediaQuery**: `string`

media query that must match if the sizes are applicable

***

### sizesSupported

> `readonly` **sizesSupported**: [`SlotSize`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/googleAdManager/type-aliases/SlotSize.md)[]

static sizes that are support if the media query matches
