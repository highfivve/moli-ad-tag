# Type Alias: Position

> > **Position**: `"in-page"` \| `"interstitial"` \| `"out-of-page"` \| `"out-of-page-interstitial"` \| `"out-of-page-top-anchor"` \| `"out-of-page-bottom-anchor"` \| `"anchor-bottom"` \| `"anchor-top"`

Configure the ad slot position

- `in-page` is the standard display ad
- 'interstitial' combines the out-of-page-interstitial with prebid demand. It's a custom extension.
- `out-of-page` uses the `defineOutOfPageSlot` API
- `out-of-page-interstitial` - `googletag.enums.OutOfPageFormat.INTERSTITIAL`
- `out-of-page-top-anchor` - `googletag.enums.OutOfPageFormat.TOP_ANCHOR`
- `out-of-page-bottom-anchor` - `googletag.enums.OutOfPageFormat.BOTTOM_ANCHOR`
- `anchor-bottom` / `anchor-top` combine the out-of-page top/bottom anchor with prebid
  demand, analogous to `interstitial` vs `out-of-page-interstitial`. Which channel is used
  is decided by the anchor waterfall (see `auction.AnchorConfig`).

## See

 - [Display anchor ad](https://developers.google.com/publisher-tag/samples/display-anchor-ad)
 - [OutOfPageFormat](https://developers.google.com/publisher-tag/reference#googletag.enums.OutOfPageFormat)
