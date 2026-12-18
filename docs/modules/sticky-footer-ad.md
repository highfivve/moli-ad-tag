# sticky-footer-ad

> Out of page formats for mobile and desktop that are sticky at the bottom of the page.
> This is similar to the [Anchor Ads](https://developers.google.com/publisher-tag/samples/display-anchor-ad) provided
> by Google Ad Manager.

# Sticky Footer Ads

## Integration

In your `index.ts` import and register the module.

```js
import { StickyFooterAds } from '@highfivve/module-sticky-footer-ads';
moli.registerModule(new StickyFooterAds({
  mobileStickyDomId: 'ad-mobile-sticky',
  desktopFloorAdDomId: 'ad-floorad',
  disallowedAdvertiserIds: [ 111111, 222222 ]
}, window));
```

Next you need to add the required HTML and CSS on your page. See the [footer ads documentation](https://highfivve.github.io/footer-ads/)

**Important**
The `data-ref`s are not configurable and are currently hardcoded. Make sure that they are correct.

## Resources

- [Documentation](https://highfivve.github.io/footer-ads/)

## Functions

### createStickyFooterAd()

> **createStickyFooterAd**(): `IModule`

## Sticky Footer Ads

Provides the javascript integration for sticky  footer ads, which consist of

- close button feature
- removing HTML if the advertiser provides the entire ad creative
- removing HTML if ad is empty
- showing HTML if ad is none-empty

#### Returns

`IModule`

#### See

https://highfivve.github.io/footer-ads/
