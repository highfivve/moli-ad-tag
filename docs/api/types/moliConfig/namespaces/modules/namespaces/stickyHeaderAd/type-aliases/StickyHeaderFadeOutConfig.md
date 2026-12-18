# Type Alias: StickyHeaderFadeOutConfig

> > **StickyHeaderFadeOutConfig**: `object`

Configure intersection observer that controls the fade out behaviour

## Type declaration

### options?

> `readonly` `optional` **options**: `Pick`\<`IntersectionObserverInit`, `"rootMargin"` \| `"threshold"`\>

NOTE: this is a server generated config and can only contain static values, thus we pick only properties that
      are representable as JSON values.

### selector

> `readonly` **selector**: `string`

The recommendation is to use the first content slot DOM ID as a selector.

Other values may be chosen if

- no content slots available
- hide earlier based on another element

Note: You can also use multiple selectors, e.g. `#content_1, #content_2`.  The first element that is found will be used.
