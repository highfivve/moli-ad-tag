# Interface: ConsentConfig

> Configuration additional consent configuration

## Properties

### disableLegitimateInterest?

> `readonly` `optional` **disableLegitimateInterest**: `boolean`

If set to `true` ad requests will be aborted when there's only
legitimate interest established for at least one purpose.

***

### enabled?

> `readonly` `optional` **enabled**: `boolean`

Disables consent handling the ad tag. This has a handful of use cases

1. Debugging and testing, when the CMP has issues
2. Disable for regions without data privacy legislation

When disabled, moli will provide default values for

* the `tcData` object in the ad request context. `gdprApplies` will be `0`

***

### useLimitedAds?

> `readonly` `optional` **useLimitedAds**: `boolean`

If set to `false`, standard `gpt.js` will be loaded and not privacy configuration is set.

From the google documentation examples

> In order to manually control limited, you must load GPT from the limited ads URL. The version of GPT served
> from this URL contains additional safeguards against accessing client-side storage by default. To accomplish
> this, certain library operations are delayed until after the first call to display(), leading to a slight
> decrease in performance compared to the standard version of GPT.

#### Default

`true`

#### See

 - https://support.google.com/admanager/answer/9805023
 - https://developers.google.com/publisher-tag/samples/display-limited-ad?hl=en
 - https://developers.google.com/publisher-tag/reference?hl=de#googletag.PrivacySettingsConfig_nonPersonalizedAds
