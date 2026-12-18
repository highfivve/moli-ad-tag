# Interface: IHooks

> > `readonly` **afterRequestAds**: (`state`) => `void`[]

## Properties

### afterRequestAds

This function is triggered after `requestAds()` is being called and the ad tag
state is

- `finished`
- `error`
- `spa`

## Use cases

Use this hook if you need to trigger certain events, when all the ad slots are fully configured.
For example if you can load some lazy slots immediately in certain situations and want to fire
the trigger event as soon as possible.

#### Example

```
window.moli.que.push(function(moliAdTag) {
   moliAdTag.afterRequestAds((state) => {
      if(state === 'finished') {
        triggerLazyLoadingEvents();
      }
   });

   // trigger ads
   moliAdTag.requestAds();
});
```

***

### beforeRequestAds

> `readonly` **beforeRequestAds**: [`BeforeRequestAdsHook`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliRuntime/namespaces/MoliRuntime/namespaces/state/type-aliases/BeforeRequestAdsHook.md)[]

This function is triggered before the state changes to `requestAds`.

## Use cases

Use this hook if you need to access the final [[Moli.MoliConfig]].

#### Param

the final [[Moli.MoliConfig]]
