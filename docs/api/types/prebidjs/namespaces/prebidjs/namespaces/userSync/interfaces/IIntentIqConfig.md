# Interface: IIntentIqConfig

> The single IntentIQ configuration object.

IntentIQ requires that the `intentIqId` userId submodule and the `iiqAnalytics` analytics
adapter are configured with the **same** object - the analytics adapter reads the A/B group
and first-party data the userId submodule stored, so a divergent `partner`, `domainName` or
`ABTestingConfigurationSource` silently breaks reporting. This type is therefore the union of
both parameter sets, and the `intentiq` module builds exactly one instance of it and passes
it to `userSync.userIds[].params` and to `pbjs.enableAnalytics` - see `ads/modules/intentiq`.

It is never authored in `MoliConfig`. It is assembled by the module from
`modules.intentiq.IntentIqModuleConfig` plus runtime-derived values.

## See

 - https://github.com/prebid/Prebid.js/blob/master/modules/intentIqIdSystem.ts
 - https://github.com/prebid/Prebid.js/blob/master/modules/intentIqAnalyticsAdapter.ts
 - https://docs.prebid.org/dev-docs/modules/userid-submodules/intentiq.html

## Properties

### ABTestingConfigurationSource?

> `readonly` `optional` **ABTestingConfigurationSource**: [`IntentIqABConfigSource`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/userSync/type-aliases/IntentIqABConfigSource.md)

Determines how the A/B test group is assigned. Defaults to `'IIQServer'`.

***

### abPercentage?

> `readonly` `optional` **abPercentage**: `number`

Percentage of users placed in the WITH_IIQ (group A) cohort. Accepts 0-100; values outside
that range are clamped. Defaults to 95. Only used when `ABTestingConfigurationSource` is
`'percentage'` or `'IIQServer'` (no prior server termination cause).

***

### adUnitConfig?

> `readonly` `optional` **adUnitConfig**: `2` \| `1` \| `3` \| `4`

`iiqAnalytics` only. Controls how the `placementId` field in reports is populated:
1 = adUnitCode then placementId (default), 2 = placementId then adUnitCode,
3 = adUnitCode only, 4 = placementId only.

Out of scope for v1 - never populated by moli.

***

### additionalParams?

> `readonly` `optional` **additionalParams**: [`IIntentIqAdditionalParam`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/userSync/interfaces/IIntentIqAdditionalParam.md)[]

Custom parameters appended to pixel request and report URLs.

`intentIqIdSystem` types this as a `Record`, but both it and `intentIqAnalyticsAdapter`
hand the value to `handleAdditionalParams`, which returns the URL unchanged unless the
value is an array - so the array shape is the only one that does anything at runtime.

Out of scope for v1 - never populated by moli.

***

### browserBlackList?

> `readonly` `optional` **browserBlackList**: `string`

Comma-separated list of browser names (lowercase) that should be excluded from identity
resolution, e.g. `'chrome,safari'`.

***

### callback()?

> `readonly` `optional` **callback**: (`data`) => `void`

Invoked when the identity lookup completes or times out. Receives the resolved EID payload
or an empty string when the browser is blacklisted or the user is opted out.

Not used by moli in v1 - always left unset.

#### Parameters

• **data**: `string` \| `object`

#### Returns

`void`

***

### chTimeout?

> `readonly` `optional` **chTimeout**: `number`

Timeout in milliseconds for fetching Client Hints before falling back to an empty string.
Defaults to 10 ms.

Out of scope for v1 - never populated by moli.

***

### domainName?

> `readonly` `optional` **domainName**: `string`

Publisher domain name, used to build the referrer URL parameter.

Computed at runtime by the `intentiq` module from `adUnitPathVariables.domain` - never
configurable.

***

### gamObjectReference?

> `readonly` `optional` **gamObjectReference**: `Record`\<`string`, `unknown`\>

Reference to the `googletag` object, used for automatic targeting key injection.

Computed at runtime by the `intentiq` module from `window.googletag` whenever
`gamParameterName` is set - never configurable.

***

### gamParameterName?

> `readonly` `optional` **gamParameterName**: `string`

GAM targeting key used to pass the A/B group. Defaults to `'intent_iq_group'`.

***

### gamPredictReporting?

> `readonly` `optional` **gamPredictReporting**: `boolean`

`iiqAnalytics` only. Enable GAM predict-score reporting, which requires
`gamObjectReference`. Defaults to `false`.

Out of scope for v1 - never populated by moli.

***

### group?

> `readonly` `optional` **group**: `"A"` \| `"B"`

Explicit A/B group override. Only used when `ABTestingConfigurationSource` is `'group'`.

***

### groupChanged()?

> `readonly` `optional` **groupChanged**: (`group`, `terminationCause`?) => `void`

Called whenever the resolved A/B group changes. Receives the new group (`'A'` | `'B'`) and
the server termination-cause code when available.

Not used by moli in v1 - always left unset.

#### Parameters

• **group**: `"A"` \| `"B"`

• **terminationCause?**: `number`

#### Returns

`void`

***

### iiqPixelServerAddress?

> `readonly` `optional` **iiqPixelServerAddress**: `string`

Override for the IntentIQ pixel/sync server base URL. Derived from `region` if unset.

Out of scope for v1 - never populated by moli.

***

### iiqServerAddress?

> `readonly` `optional` **iiqServerAddress**: `string`

Override for the IntentIQ API server base URL. Derived from `region` if unset.

Out of scope for v1 - never populated by moli.

***

### manualWinReportEnabled?

> `readonly` `optional` **manualWinReportEnabled**: `boolean`

`iiqAnalytics` only. Set to `true` to allow manual win reporting via
`window.intentIqAnalyticsAdapter_<partnerId>.reportExternalWin()`. Defaults to `false`.

Set to `true` by the `intentiq` module whenever `modules.intentiq.IntentIqModuleConfig.bidders`
is non-empty (Manual Win Report) - never configurable on its own.

***

### pai?

> `readonly` `optional` **pai**: `string`

Partner-supplied Advertiser ID.

Out of scope for v1 - never populated by moli.

***

### partner

> `readonly` **partner**: `number`

Partner ID assigned by IntentIQ. Required.

***

### partnerClientId?

> `readonly` `optional` **partnerClientId**: `string`

Partner-supplied first-party client identifier.

Out of scope for v1 - never populated by moli.

***

### partnerClientIdType?

> `readonly` `optional` **partnerClientIdType**: `number`

Type code for `partnerClientId`. Must be a positive integer recognised by the IntentIQ
server.

Out of scope for v1 - never populated by moli.

***

### pcid?

> `readonly` `optional` **pcid**: `string`

Partner-supplied client identifier used internally by IntentIQ (first-party cookie id).

Out of scope for v1 - never populated by moli.

***

### region?

> `readonly` `optional` **region**: `string`

Geo-region routing hint for the IntentIQ API/sync servers.

Always hardcoded to `'gdpr'` by the `intentiq` module - never configurable.

***

### reportMethod?

> `readonly` `optional` **reportMethod**: `"GET"` \| `"POST"`

`iiqAnalytics` only. HTTP method used to send reports. Defaults to `'GET'`.

Out of scope for v1 - never populated by moli.

***

### reportingServerAddress?

> `readonly` `optional` **reportingServerAddress**: `string`

`iiqAnalytics` only. Override for the IntentIQ reporting server base URL. Derived from
`region` if unset.

Out of scope for v1 - never populated by moli.

***

### siloEnabled?

> `readonly` `optional` **siloEnabled**: `boolean`

When `true`, first-party data is stored under a partner-specific key so multiple IntentIQ
configurations on the same page do not collide.

Out of scope for v1 - never populated by moli.

***

### sourceMetaData?

> `readonly` `optional` **sourceMetaData**: `string`

Human-readable metadata tag describing the integration source (e.g. `'prebid'`, `'amp'`).
Translated to a numeric code internally.

Out of scope for v1 - never populated by moli.

***

### sourceMetaDataExternal?

> `readonly` `optional` **sourceMetaDataExternal**: `number`

Numeric metadata code for the integration source when a specific override is required.

Out of scope for v1 - never populated by moli.

***

### timeoutInMillis?

> `readonly` `optional` **timeoutInMillis**: `number`

Milliseconds to wait for the server response before firing `callback` with whatever data is
currently available. Defaults to 500 ms.

Out of scope for v1 - never populated by moli.
