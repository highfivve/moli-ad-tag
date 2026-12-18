# Interface: IntentIqModuleConfig

> Configures **both** IntentIQ prebid integration points from this single config: the
> `intentIqId` userId provider and the `iiqAnalytics` analytics adapter. IntentIQ requires the
> two to share one config object, so the module builds one and passes it to both - the
> analytics adapter is not configured in `MoliConfig.prebid.analyticAdapters`, and the userId
> entry is not authored in `MoliConfig.prebid.config.userSync`. The module is the only writer
> of either.

## IntentIQ module configuration

The analytics adapter is enabled whenever this module is enabled - there is no separate
toggle, since analytics without the matching userId config reports nothing useful.

## Example

```json
{
  "intentiq": {
    "enabled": true,
    "partner": 123456,
    "gamParameterName": "intent_iq_group"
  }
}
```

## See

https://docs.prebid.org/dev-docs/modules/userid-submodules/intentiq.html

## Extends

- [`IModuleConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/interfaces/IModuleConfig.md)

## Properties

### ABTestingConfigurationSource?

> `readonly` `optional` **ABTestingConfigurationSource**: [`IntentIqABConfigSource`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/userSync/type-aliases/IntentIqABConfigSource.md)

Determines how the A/B test group is assigned. Defaults to `'IIQServer'` in prebid.

***

### abPercentage?

> `readonly` `optional` **abPercentage**: `number`

Percentage of users placed in the WITH_IIQ (group A) cohort. Accepts 0-100. Defaults to 95
in prebid. Only used when `ABTestingConfigurationSource` is `'percentage'` or `'IIQServer'`.

***

### bidders?

> `readonly` `optional` **bidders**: `string`[]

The IntentIQ Bidders: bidder codes that receive the IntentIQ id. Computed by
highfivve-portal (active bidders minus an operator-chosen exclusion, see highfivve-portal
ADR 0041) and never authored by hand. Includes bidder aliases and PBS bidder aliases, which
is why this is a plain `string[]` rather than `prebidjs.BidderCode[]`.

A **non-empty** list turns on two things - there is no other flag. First, the `intentIqId`
userId provider gets `bidders`, so only these bidders receive the IntentIQ EID. Second, the
Manual Win Report: the shared IntentIQ config object gets `manualWinReportEnabled: true`,
so the `iiqAnalytics` adapter stops reporting wins itself, and the module reports wins of
these bidders only, on prebid's `bidWon` event, via
`window.intentIqAnalyticsAdapter_<partner>.reportExternalWin`.

Absent or empty means every bidder gets the IntentIQ id and the `iiqAnalytics` adapter
reports every win itself.

#### Example

```json
{
  "intentiq": {
    "enabled": true,
    "partner": 123456,
    "bidders": ["appnexus", "criteo", "pubmatic"]
  }
}
```

***

### browserBlockList?

> `readonly` `optional` **browserBlockList**: `string`

Comma-separated list of browser names (lowercase) that should be excluded from identity
resolution, e.g. `'chrome,safari'`.

Named `browserBlockList` (not `browserBlackList`) - we avoid non-inclusive terminology in
our own naming. The underlying prebid `intentIqId`/`iiqAnalytics` params still use
`browserBlackList`, since that's IntentIQ's own third-party API field name and out of our
control; this module translates between the two at runtime.

***

### enabled

> `readonly` **enabled**: `boolean`

If set to true the module will be enabled.

#### Inherited from

[`IModuleConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/interfaces/IModuleConfig.md).[`enabled`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/interfaces/IModuleConfig.md#enabled)

***

### gamParameterName?

> `readonly` `optional` **gamParameterName**: `string`

GAM targeting key used to pass the A/B group. Defaults to `'intent_iq_group'` in prebid.

If set, the module passes `window.googletag` as the `gamObjectReference` so the IntentIQ
userId submodule can set the targeting key itself.

***

### group?

> `readonly` `optional` **group**: `"A"` \| `"B"`

Explicit A/B group override. Only used when `ABTestingConfigurationSource` is `'group'`.

***

### labelCondition?

> `readonly` `optional` **labelCondition**: `LabelCondition`

Optional configuration to activate the module only if the specific label conditions are met.

#### Inherited from

[`IModuleConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/interfaces/IModuleConfig.md).[`labelCondition`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/interfaces/IModuleConfig.md#labelcondition)

***

### partner

> `readonly` **partner**: `number`

Partner ID assigned by IntentIQ.

***

### refreshUserIds?

> `readonly` `optional` **refreshUserIds**: `boolean`

If `true`, the module calls `pbjs.refreshUserIds({ submoduleNames: ['intentIqId'] })` right
after it merged the `intentIqId` userId provider into the prebid config. Absent or `false`
means no refresh.

The refresh covers **only** `intentIqId` and only runs after the module's own merge. It works
around a race in Prebid.js < 11.40.0, where the userId module could initialize before the
merge and never pick up `intentIqId`. Prebid.js 11.40.0 fixed this upstream
(https://github.com/prebid/Prebid.js/pull/15691).

Set by highfivve-portal based on the Prebid.js version of the distribution. The ad tag does
not check the Prebid.js version itself.

Temporary: will be removed once all distributions are on Prebid.js >= 11.40.0.

***

### scriptUrl?

> `readonly` `optional` **scriptUrl**: `string`

Optional URL of IntentIQ's alternative raw CDN tag script. If set, the module loads this
script in an init step. This is not a prebid configuration field.

***

### storage?

> `readonly` `optional` **storage**: `object`

Storage settings for the userId provider. `type` and `name` are always `html5` /
`intentIqId` and cannot be configured.

#### expires?

> `readonly` `optional` **expires**: `number`

How long (in days) the id is stored. Defaults to `0`.

#### refreshInSeconds?

> `readonly` `optional` **refreshInSeconds**: `number`

How long (in seconds) before the id is refreshed. Defaults to `0`.
