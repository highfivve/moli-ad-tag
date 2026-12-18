# Type Alias: AnchorChannel

> > **AnchorChannel**: `"gam"` \| `"c"`

## Anchor channels

A channel is the type of integration, which a top or bottom anchor ad will be rendered
through. Structurally identical to [InterstitialChannel](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/auction/type-aliases/InterstitialChannel.md).

- `gam`: The anchor ad is rendered through GAM's `defineOutOfPageSlot` with
  `TOP_ANCHOR`/`BOTTOM_ANCHOR`. Collapsibility is a GAM-UI/line-item setting applied to
  this channel's creative - not a distinct channel or format value.
- `c`: The anchor ad is rendered through our custom sticky header/footer container with
  prebid demand.
