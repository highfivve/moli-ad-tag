# Interface: ISeedtagParams

> https://docs.prebid.org/dev-docs/bidders/seedtag

## See

## Properties

### adUnitId

> `readonly` **adUnitId**: `string`

AdUnitID provided by seedtag.

#### Example

```ts
`00000`
```

***

### placement

> `readonly` **placement**: `"inScreen"` \| `"inArticle"` \| `"inBanner"` \| `"inTerstitial"`

Adunit placement

It's really called `inTerstitial`, even it is a typo. It is weirdly consistent with the
other placement values.

***

### publisherId

> `readonly` **publisherId**: `string`

PublisherID povided by seedtag.

#### Example

```ts
`0000-0000-01`
```
