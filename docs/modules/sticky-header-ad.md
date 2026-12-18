# sticky-header-ad

> Out of page formats for mobile and desktop that are sticky at the top of the page.
> This is similar to the [Anchor Ads](https://developers.google.com/publisher-tag/samples/display-anchor-ad) provided
> by Google Ad Manager.

# Sticky Header Ads

See also

- https://googleads.github.io/google-publisher-tag-samples/display-anchor-ad/js/demo.html
- https://support.google.com/admanager/answer/10452255?hl=en

## Integration

In your `index.ts` import and register the module.

```js
import { createStickyHeaderAd } from '@highfivve/module-sticky-header-ad';
moli.registerModule(createStickyHeaderAd());
```

Next you need to add the required HTML and CSS on your page. See the [sticky header ads documentation](https://highfivve.github.io/footer-ads/)

**Important**
The `data-ref`s are not configurable and are currently hardcoded. Make sure that they are correct.

## Single Page Apps

This module is NOT ready for single page applications yet.

## Resources

- [Documentation](https://highfivve.github.io/footer-ads/)
- [Ads to viewport height ration](https://developers.google.com/publisher-ads-audits/reference/audits/viewport-ad-density?hl=en)

## Functions

### createStickyHeaderAd()

> **createStickyHeaderAd**(): `IModule`

## Sticky Headers Ad

Provides the javascript integration for sticky header ads, which consist of

- close button feature
- removing HTML if the advertiser provides the entire ad creative
- removing HTML if ad is empty
- showing HTML if ad is none-empty

#### Returns

`IModule`

#### See

https://highfivve.github.io/footer-ads/
