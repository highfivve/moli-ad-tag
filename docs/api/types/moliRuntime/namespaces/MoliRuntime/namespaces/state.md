# state

> The state machine is defined as:

## State transitions

```
                                                                                  setXYZ / addXYZ
                                                                                  requestAds()

                                                                                  +----------+
                                                                                  |          |
                                                                                  |          |
                                                                                  |          v
                                                                                  |
                                        +------------+     requestAds()     +-----+-------------------------+
                                        |            |                      |                               |
                                        | configured |  +---------------->  | Single Page App               |
                                        |            |                      | spa-requestAds / spa-finished |
                                        +------------+                      +-------------------------------+

                                              ^
                                              |
                                              |  enableSinglePageApp()
                                              |                                        ads ok        +----------+
                                              |                                                      |          |
                                              |                                     +------------>   | finished |
                                              +                                     |                |          |
                                                                                    |                +----------+
+--------------+    configure(config)   +------------+      requestAds()     +------+-----+
|              |                        |            |                       |            |
| configurable |  +-------------------> | configured |  +----------------->  | requestAds |
|              |                        |            |                       |            |
+--------------+                        +------------+                       +------+-----+
                                                                                    |                +----------+
  +         ^                            +         ^                                |                |          |
  |         |                            |         |                                +------------->  | error    |
  +  setXYZ +                            +  setXYZ +                                                 |          |
     addXYZ                                 addXYZ                                     ads not ok    +----------+

```

Each state has allowed operations and transitions

### Configurable state

In this state the ad tag can be customized. All `getXYZ` and `addXYZ` methods
can be called.

* `addXYZ` - with transition `configurable -> configurable`
* `setXYZ` - with transition `configurable -> configurable`
* `configure` - with transition `configurable ->  configured`
   Sets the main configuration. Changes can still be made.
* `requestAds` - with transition `configurable -> configurable`
  After `moli.configure` has been called, ads will be requested immediately.

### Configured state

The main ad configuration has been set. `moli.getConfig` now returns the current
configuration.

* `addXYZ` - with transition `configured -> configured`
* `setXYZ` - with transition `configured -> configured`
* `requestAds` - with transition `configured -> requestAds`.
  No changes are allowed anymore

### RequestAds state

No changes are allowed anymore. The configuration is frozen. All `addXYZ` and `setXYZ`
calls will fail.

Two state transitions will happen:

1. After all ads have been loaded successfully: `requestAds -> finished`
1. After an error during ad loading: `requestAds -> error`

### Single Page App state

In this state the ad tag allows to call `requestAds()` multiple times. The ad tag state will
remain `spa` if there are no errors. Note that `requestAds()` call is only allowed if the
`window.location.href` has changed. This is a safety guard against unwanted ad fraud behaviour.

KeyValues and Labels are handled depending on their source:

- keyValues and labels from the static configuration shipped with the ad tag persist.
- keyValues and labels configured via `setTargeting(...)` and `addLabel(...)` are only valid
  for the next `requestAds()` call and will be cleaned afterwards.

Supported loading behaviours is `eager`.

#### Integration

Single page applications are quite more complex than purely server-side-rendered websites. We have
a set of APIs at our disposal to deal with that.
*
Slots that are **server-side rendered** and never removed. Examples for this there are header area slots
   that are part of the generic page layout that does not change on any page.
   *Configuration:* Use the `eager` loading behaviour.

Eager slots (configuration 1) don't need any special handling as the DOM element is present when the
site is being delivered and everything works as if it weren't a single page app.

### Finished state

All ads have been successfully loaded.

### Error state

An error occurred while were being loaded.

## Index

### Interfaces

- [IConfigurable](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliRuntime/namespaces/MoliRuntime/namespaces/state/interfaces/IConfigurable.md)
- [IConfigured](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliRuntime/namespaces/MoliRuntime/namespaces/state/interfaces/IConfigured.md)
- [IError](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliRuntime/namespaces/MoliRuntime/namespaces/state/interfaces/IError.md)
- [IFinished](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliRuntime/namespaces/MoliRuntime/namespaces/state/interfaces/IFinished.md)
- [IHooks](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliRuntime/namespaces/MoliRuntime/namespaces/state/interfaces/IHooks.md)
- [IRequestAds](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliRuntime/namespaces/MoliRuntime/namespaces/state/interfaces/IRequestAds.md)
- [ISinglePageApp](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliRuntime/namespaces/MoliRuntime/namespaces/state/interfaces/ISinglePageApp.md)
- [IState](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliRuntime/namespaces/MoliRuntime/namespaces/state/interfaces/IState.md)

### Type Aliases

- [AfterRequestAdsStates](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliRuntime/namespaces/MoliRuntime/namespaces/state/type-aliases/AfterRequestAdsStates.md)
- [BeforeRequestAdsHook](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliRuntime/namespaces/MoliRuntime/namespaces/state/type-aliases/BeforeRequestAdsHook.md)
- [IStateMachine](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliRuntime/namespaces/MoliRuntime/namespaces/state/type-aliases/IStateMachine.md)
- [States](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliRuntime/namespaces/MoliRuntime/namespaces/state/type-aliases/States.md)
