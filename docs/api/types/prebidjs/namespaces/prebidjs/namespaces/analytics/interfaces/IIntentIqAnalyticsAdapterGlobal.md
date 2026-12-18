# Interface: IIntentIqAnalyticsAdapterGlobal

> The global the `iiqAnalytics` adapter defines as `window.intentIqAnalyticsAdapter_<partner>`
> when it is enabled. `reportExternalWin` only reports when the adapter was enabled with
> `manualWinReportEnabled: true`.

## Properties

### reportExternalWin()

> `readonly` **reportExternalWin**: (`data`) => `boolean` \| `void`

#### Parameters

• **data**: [`IIntentIqExternalWinData`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/analytics/interfaces/IIntentIqExternalWinData.md)

#### Returns

`boolean` \| `void`
