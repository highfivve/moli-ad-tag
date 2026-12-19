# Interface: MoliTag

> This defines the publisher facing API. When the ad tag is configured in _publisher mode_, which means it doesn't fire
> `requestAds()` immediately after being loaded, publishers can customize the integration.

# Moli Ad Tag

## Usage

The general usage pattern is like `gpt` or `prebid`. If the ad tag is not yet available, commands can be pushed to
a que that will eventually be processed.

## Example

```
window.moli = window.moli || { que: [] };
window.moli.que.push(function(moliAdTag) {
  moliAdTag.requestAds()
});
```

## See

 - [[state]] module for more information on how molis internal flow works
 - [[behaviour]] module for more information on slot loading behaviour
 - [[consent]] module for more information on GDPR / DSVGO configuration options
 - [[reporting]] module for more information on how access metrics provided by moli
 - [[MoliLogger]] on how to configure your own logging with moli

## Properties

### addEventListener()

> **addEventListener**: \<`T`\>(`event`, `listener`, `options`?) => `void`

Add an event listener for ad request events.

#### Type Parameters

• **T** *extends* keyof `EventMap`

#### Parameters

• **event**: `T`

The event type

• **listener**: `EventListener`\<`T`\>

The callback function to be executed with event-specific data

• **options?**: `EventListenerOptions`

Optional configuration for the listener

#### Returns

`void`

***

### configLabel?

> `optional` **configLabel**: `string`

The label that is used to identify the configuration in the ad tag.

This value is set by the `configureFromEndpoint` bundle that reads the script tag information.
It may be undefined if the ad tag is configured manually or the `configureFromEndpoint` bundle failed.

***

### que

> **que**: `object`

Queue for async loading and processing

#### push()

Push a single command into the queue.

##### Parameters

• **cmd**: [`MoliCommand`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliRuntime/namespaces/MoliRuntime/type-aliases/MoliCommand.md)

##### Returns

`void`

***

### removeEventListener()

> **removeEventListener**: \<`T`\>(`event`, `listener`) => `void`

Remove an event listener for ad request events.

#### Type Parameters

• **T** *extends* keyof `EventMap`

#### Parameters

• **event**: `T`

The event type

• **listener**: `EventListener`\<`T`\>

The callback function to remove

#### Returns

`void`

***

### version

> **version**: `string`

the moli ad tag library version

## Methods

### ~~addLabel()~~

> **addLabel**(`label`): `void`

Adds a label to the static label list.

#### Parameters

• **label**: `String`

to be added

#### Returns

`void`

#### Deprecated

use `setConfig({ labels: [label] })` instead

***

### afterRequestAds()

> **afterRequestAds**(`callback`): `void`

Set the afterRequestAds hook, which is triggered after the ads have been requested.
The callback will receive the name of the new state the ad tag has.

#### Parameters

• **callback**

#### Returns

`void`

***

### beforeRequestAds()

> **beforeRequestAds**(`callback`): `void`

Set the beforeRequestAds hook, which is triggered before the ads are being requested
with the final [[Moli.MoliConfig]].

#### Parameters

• **callback**

#### Returns

`void`

***

### configure()

> **configure**(`config`): `Promise`\<`null` \| [`IStateMachine`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliRuntime/namespaces/MoliRuntime/namespaces/state/type-aliases/IStateMachine.md)\>

**WARNING**
This method is called by the ad tag and can only be called once. If the publisher calls
`configure` then the ad configuration provided by the ad tag may not be used.

#### Parameters

• **config**: [`MoliConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/interfaces/MoliConfig.md)

the ad configuration

#### Returns

`Promise`\<`null` \| [`IStateMachine`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliRuntime/namespaces/MoliRuntime/namespaces/state/type-aliases/IStateMachine.md)\>

a promise which resolves when the content of all eagerly initialized slots are loaded

***

### getConfig()

> **getConfig**(): `null` \| `Readonly`\<[`MoliConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/interfaces/MoliConfig.md)\>

Returns the  current state of the configuration. This configuration may not be final!
If you need to access the final configuration use the `beforeRequestAds` method to configure
a callback.

#### Returns

`null` \| `Readonly`\<[`MoliConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/interfaces/MoliConfig.md)\>

the configuration used to initialize the ads. If not yet initialized, null.

#### See

[[beforeRequestAds]]

***

### getPageTargeting()

> **getPageTargeting**(): `Readonly`\<[`Targeting`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/googleAdManager/interfaces/Targeting.md)\>

Returns the current page targeting. It's a snapshot of the current targeting values set by the server side
`targeting` property and the client side `setTargeting` and `addLabel` method invocations that are stored in the
`MoliRuntimeConfig`.

Runtime configuration takes precedence over the static configuration.

`ortb2` is the exception to the per-key merge the other fields use: the static
`targeting.ortb2` and the runtime half set via `setConfig({ ortb2 })` are deep merged into
a fresh object, with arrays concatenated and the runtime half winning on scalars. It is
`{}` when neither half is set.

#### Returns

`Readonly`\<[`Targeting`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/googleAdManager/interfaces/Targeting.md)\>

the current page targeting

***

### getRuntimeConfig()

> **getRuntimeConfig**(): `Readonly`\<[`MoliRuntimeConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliRuntime/namespaces/MoliRuntime/interfaces/MoliRuntimeConfig.md)\>

Returns the current runtime configuration. This configuration may not be final!

Note, that even if the type declares it as readonly, the configuration is mutable. Don't make use of this!
Always use moli APIs to change the configuration.

#### Returns

`Readonly`\<[`MoliRuntimeConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliRuntime/namespaces/MoliRuntime/interfaces/MoliRuntimeConfig.md)\>

the current state of the runtime config.

***

### getState()

> **getState**(): [`States`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliRuntime/namespaces/MoliRuntime/namespaces/state/type-aliases/States.md)

#### Returns

[`States`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliRuntime/namespaces/MoliRuntime/namespaces/state/type-aliases/States.md)

the current state name

***

### openConsole()

> **openConsole**(`path`?): `void`

Open the moli debug console.

Request the debug bundle and start the debug mode.

#### Parameters

• **path?**: `string`

[optional] full path to the moli debug script.

#### Returns

`void`

***

### refreshAdSlot()

> **refreshAdSlot**(`domId`, `options`?): `Promise`\<`"queued"` \| `"refreshed"`\>

Refresh the given ad slot as soon as possible.

This is only possible for ad slots with a `manual` loading behaviour.

Ad slots are batched until requestAds() is being called. This reduces the amount of requests made to the
ad server if the `refreshAdSlot` calls are before the ad tag is loaded.

## Queued calls

A call is queued (resolves with `'queued'`) before `requestAds()`, while a single page application is
requesting ads, or after a single page application navigated and before the next `requestAds()`.
Queued calls keep their options:

- If the same domId is queued twice, the last call wins entirely.
- Calls queued before `requestAds()` (or after a navigation) are loaded by the first ad request of the page,
  which only loads `manual` slots. A queued call for any other slot is dropped, and the options of a
  queued call for an `eager` slot are ignored, both with a warning. Calls queued while a single page
  application is requesting ads are refreshed afterwards like an immediate call. If the user already
  navigated away from that page (checked with `spa.validateLocation`), they are queued for the next
  `requestAds()` instead, like calls after a navigation.
- A queued call with a `delay` runs as its own refresh, grouped with other calls of the same `timeoutMs`.

**Usage**

Refreshing a single ad slot that has loading behaviour `manual`.

```javascript
moli.refreshAdSlots(['content_1']);
```

Refreshing multiple ad slots that have loading behaviour `manual`.

```javascript
moli.refreshAdSlots(['content_1', 'content_2']);
```

## Backfill setups

Refreshing a single ad slot that has loading behaviour `backfill` with custom options.

```javascript
moli.refreshAdSlots(['content_1'], { loaded: 'backfill' });
```

## Refresh an eagerly loaded slot

This is useful if you have a fully rendered page on the server and the ad slot can be eagerly
requested, but the user can alter the page afterwards, e.g. filtering the content or changing the layout and
the slot should be refreshed.

```javascript
moli.refreshAdSlots(['content_1'], { loaded: 'eager' });
```

## Refresh Targeting

Key-values for Google Ad Manager on this ad request only, e.g. to mark an impression that a page
widget hands back to the publisher's ads as a passback.

```javascript
moli.refreshAdSlot('content_1', { targeting: { passback: 'true', passbackOrigin: 'inlineAI' } });
```

- Lifetime: one ad request. moli clears the keys on the next refresh of the slot, unless that
  refresh call sets them again. A bridge passback of the same render still sees them, and a call
  that sets `passback: 'true'` blocks a bridge passback of the same render.
- Precedence per key: refresh call > slot config `gpt.targeting` > page `keyValues`. Keys that moli
  manages itself win: the Prebid (`hb_*`) and Amazon TAM keys overwrite them, the format key (`f`) of a
  call is ignored.
- Google Ad Manager only, not sent to Prebid or Amazon TAM.
- If the same domId is queued twice, the last call wins, the targeting is not merged.

#### Parameters

• **domId**: `string` \| `string`[]

identifies the ad slot or ad slots

• **options?**: [`RefreshAdSlotsOptions`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliRuntime/namespaces/MoliRuntime/interfaces/RefreshAdSlotsOptions.md)

optional options to override the default refreshing behaviour

#### Returns

`Promise`\<`"queued"` \| `"refreshed"`\>

***

### refreshBucket()

> **refreshBucket**(`bucket`, `options`?): `Promise`\<`"queued"` \| `"refreshed"`\>

Refresh the given bucket as soon as possible.

By default, this is only possible for ad slots with a `manual` loading behaviour and bucket is enabled.
You need to manually override this through the `options` parameter.

Ad slots in buckets are batched until requestAds() is being called. This reduces the amount of requests made to the
ad server if the `refreshAdSlot` calls are before the ad tag is loaded.

See the `refreshAdSlot` method for more information on how to refresh ad slots.

## Refresh Targeting

Key-values for Google Ad Manager on the next ad request of every slot in the bucket. Same rules as
for `refreshAdSlot`.

```javascript
moli.refreshBucket('content', { targeting: { passback: 'true', passbackOrigin: 'inlineAI' } });
```

#### Parameters

• **bucket**: `string`

identifies the bucket

• **options?**: [`RefreshAdSlotsOptions`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliRuntime/namespaces/MoliRuntime/interfaces/RefreshAdSlotsOptions.md)

optional options to override the default refreshing behaviour

#### Returns

`Promise`\<`"queued"` \| `"refreshed"`\>

***

### refreshInfiniteAdSlot()

> **refreshInfiniteAdSlot**(`domId`, `idOfConfiguredSlot`, `options`?): `Promise`\<`"queued"` \| `"refreshed"`\>

Copy the configuration of a slot with an `infinite` loading behaviour and add it to a slot with the given domId.
Refresh the created ad slot as soon as possible afterwards.

Ad slots are batched until requestAds() is being called. This reduces the amount of requests made to the
ad server if the `refreshInfiniteAdSlot` calls are before the ad tag is loaded.

-----------------------------------------------------------------------------------------------------------------

This API is mostly used in combination with the lazy-loading module that identifies slots
which should be treated as infinite ad units with the help of a given CSS selector.

The publisher needs to make sure:
- all infinite ad units are already in the DOM
- all infinite ad units in the DOM have the same CSS class/attribute (no domId needed, it will be set automatically in a sequential order)

Requirements in the ad tag:
- the corresponding CSS selector is used as `selector` in the configuration of the one ad slot that has an `infinite` laading behavior
- the same CSS selector is used in the lazy-loading module

## Refresh Targeting

Key-values for Google Ad Manager on this ad request only. Inline AI hands an impression back to the
publisher's ads like this:

```javascript
moli.refreshInfiniteAdSlot(domId, 'gf_content_x', {
  targeting: { passback: 'true', passbackOrigin: 'inlineAI' }
});
```

Same rules as for `refreshAdSlot`: the keys last one ad request, the call wins over the slot config
`gpt.targeting` and page `keyValues`, and they are sent to Google Ad Manager only.

#### Parameters

• **domId**: `string`

the domId of the newly created ad slot

• **idOfConfiguredSlot**: `string`

the domId of the configured ad slot with an `infinite` loading behaviour whose config should be copied

• **options?**: [`RefreshInfiniteAdSlotOptions`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliRuntime/namespaces/MoliRuntime/interfaces/RefreshInfiniteAdSlotOptions.md)

optional options of the call, e.g. Refresh Targeting

#### Returns

`Promise`\<`"queued"` \| `"refreshed"`\>

***

### registerModule()

> **registerModule**(`module`): `void`

Register a module to configure publisher specific behaviour. This API is not for external
usage. All list of modules can be received from highfivve.

#### Parameters

• **module**: `IModule`

#### Returns

`void`

***

### requestAds()

> **requestAds**(): `Promise`\<[`IConfigurable`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliRuntime/namespaces/MoliRuntime/namespaces/state/interfaces/IConfigurable.md) \| [`ISinglePageApp`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliRuntime/namespaces/MoliRuntime/namespaces/state/interfaces/ISinglePageApp.md) \| [`IFinished`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliRuntime/namespaces/MoliRuntime/namespaces/state/interfaces/IFinished.md) \| [`IError`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliRuntime/namespaces/MoliRuntime/namespaces/state/interfaces/IError.md)\>

Start requesting ads as soon as the tag has been configured.

The behaviour differs if `spa.enabled: true`

#### Returns

`Promise`\<[`IConfigurable`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliRuntime/namespaces/MoliRuntime/namespaces/state/interfaces/IConfigurable.md) \| [`ISinglePageApp`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliRuntime/namespaces/MoliRuntime/namespaces/state/interfaces/ISinglePageApp.md) \| [`IFinished`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliRuntime/namespaces/MoliRuntime/namespaces/state/interfaces/IFinished.md) \| [`IError`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliRuntime/namespaces/MoliRuntime/namespaces/state/interfaces/IError.md)\>

***

### resolveAdUnitPath()

> **resolveAdUnitPath**(`adUnitPath`, `options`?): `string`

Resolves an ad unit path by replacing the ad unit path variables.
Optionally the networkChildId can be removed.

#### Parameters

• **adUnitPath**: `string`

the ad unit path that may contain variables in the form of `{variable name}`

• **options?**: [`ResolveAdUnitPathOptions`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/type-aliases/ResolveAdUnitPathOptions.md)

configure resolving behaviour

#### Returns

`string`

***

### rewardedAd()

> **rewardedAd**(): `Promise`\<[`RewardedAdResult`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliRuntime/namespaces/MoliRuntime/type-aliases/RewardedAdResult.md)\>

Request a rewarded ad on explicit user action, e.g. a button click. The returned promise
settles once the reward flow completes - no callbacks, no manual DOM wiring.

Behind the scenes, moli runs a rewarded ad waterfall: within this single call each
channel configured in `globalAuctionContext.rewardedAd.priority` is attempted in order,
falling through to the next channel immediately on no-fill.

Every business outcome, including no-fill, resolves the promise:

- `granted`: the user completed the ad. `payload` describes the reward.
- `canceled`: the user closed the ad before a reward was granted.
- `empty`: no channel filled the request or the feature is not configured.
- `error`: the call could not be performed, e.g. another call is still in flight
  (`already-in-progress`) or the ad tag is in the `error` state (`ad-tag-error`).

The promise only rejects on unexpected technical exceptions, e.g. a crash in an
underlying channel integration - these are real errors, not business outcomes.

Calls made before the ad tag reaches the `finished` / `spa-finished` state are queued
and resolve once that state is reached. This guarantees that consent (CMP) has been
resolved before any rewarded ad script fires.

#### Returns

`Promise`\<[`RewardedAdResult`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliRuntime/namespaces/MoliRuntime/type-aliases/RewardedAdResult.md)\>

a promise that resolves with the outcome of the rewarded ad request

#### Example

```javascript
document.getElementById('unlock-article').addEventListener('click', () => {
  window.moli.que.push(function (moliAdTag) {
    moliAdTag.rewardedAd().then(result => {
      if (result.state === 'granted') {
        unlockArticle(result.payload);
      }
    });
  });
});
```

***

### ~~setAdUnitPathVariables()~~

> **setAdUnitPathVariables**(`variables`): `void`

Sets new ad unit path variables.

#### Parameters

• **variables**: [`AdUnitPathVariables`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/type-aliases/AdUnitPathVariables.md)

#### Returns

`void`

#### Deprecated

use `setConfig({ adUnitPathVariables: variables })` instead

***

### ~~setAudience()~~

> **setAudience**(`audience`): `void`

Provide additional information about the user visiting the page.

#### Parameters

• **audience**: [`AudienceTargeting`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliRuntime/namespaces/MoliRuntime/interfaces/AudienceTargeting.md)

contains all advertising relevant information about the user

#### Returns

`void`

#### Deprecated

use `setConfig({ audience })` instead

***

### setConfig()

> **setConfig**(`partial`): `void`

Generic runtime override for `MoliRuntimeConfig` fields that don't need dedicated,
verb-shaped setters of their own - see ADR 0011. Applies `partial` onto the runtime
config field-by-field; unset fields are left untouched. Each field has its own merge
semantics - see `MoliRuntimeConfigOverrides` - `labels` append (matching `addLabel`),
`targeting` merges per-key (matching `setTargeting`), `audience`/`adUnitPathVariables`
fully replace (matching `setAudience`/`setAdUnitPathVariables`). Across multiple
`setConfig()` calls there is no priority system beyond ordinary call order: later calls
win for the full-replace fields, and add on top for the additive/merging ones.

#### Parameters

• **partial**: [`MoliRuntimeConfigOverrides`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliRuntime/namespaces/MoliRuntime/type-aliases/MoliRuntimeConfigOverrides.md)

fields to overlay onto the runtime config

#### Returns

`void`

#### Example

```ts
window.moli.que.push(function(moli) {
  moli.setConfig({ adVolume: 7, labels: ['foo'], targeting: { key: 'value' } });
});
```

***

### setLogger()

> **setLogger**(`logger`): `void`

Set a custom logger that should be used for logging.

#### Parameters

• **logger**: [`MoliLogger`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliRuntime/namespaces/MoliRuntime/interfaces/MoliLogger.md)

#### Returns

`void`

#### See

[[MoliLogger]]

***

### ~~setTargeting()~~

> **setTargeting**(`key`, `value`): `void`

Set a key value. Can be used in DFP or prebid bids configuration.

#### Parameters

• **key**: `string`

• **value**: `string` \| `string`[]

#### Returns

`void`

#### Deprecated

use `setConfig({ targeting: { [key]: value } })` instead

***

### triggerDelay()

> **triggerDelay**(): `void`

Resumes all ad pipelines that have been delayed through a `refreshAdSlots()` call with a
delay option:

```ts
moli.refreshAdSlots(['content_1'], { delay: { } });
```

## Use cases

Slots are cleaned up when `requestAds()` is called, when a slot is refreshed through the
ad reload module or when `refreshAdSlot` is being called.

Use this method if there is an on-page interaction that requires the ad slot to be cleaned up,
but refreshed after another interaction. A common example would be modal popups that are opened.

1. User opens a modal
2. Refresh ad slot with delay option
3. User closes the modal
4. Call `moli.triggerDelay()` to resume the ad pipeline and refresh the ad slot

## Note

The current implementation uses `window` event listeners to trigger the delayed ad pipeline.
This might change in the future, so don't try to send those events manually.

### Event

The current implementation sends a custom event like this

```ts
window.dispatchEvent(new CustomEvent('h5v.trigger-delay'))
```

In the future, we might add a `detail` property to the event that contains the domIds for,
which the pipeline should be resumed. This is not trivial as the pipeline can't be resumed for
a subset of ad slots, but only for all ad slots that have been delayed.

#### Returns

`void`
