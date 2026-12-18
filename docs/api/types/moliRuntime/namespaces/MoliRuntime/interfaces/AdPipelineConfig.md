# Interface: AdPipelineConfig

> The AdPipeline is the driving data structure behind every ad request. It executes a set of steps in various
> phases. This additional configuration lets the publisher or modules add new steps to the pipeline.

## AdPipeline Config

## Properties

### configureSteps

> `readonly` **configureSteps**: `ConfigureStep`[]

Additional configureSteps that should be executed in every AdPipeline run.

***

### initSteps

> `readonly` **initSteps**: `InitStep`[]

Additional initSteps that should be executed in every AdPipeline run.

***

### prebidBidsBackHandler

> `readonly` **prebidBidsBackHandler**: [`PrebidBidsBackHandler`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliRuntime/namespaces/MoliRuntime/type-aliases/PrebidBidsBackHandler.md)[]

Synchronous callback immediately after bids have returned.

Note: These callbacks should not perform any initialization code or only be created once
      as this array will be accessed on every pbjs.requestBids() callback.

#### See

IModule interface for more information

***

### prepareRequestAdsSteps

> `readonly` **prepareRequestAdsSteps**: `PrepareRequestAdsStep`[]

Additional prepareRequestAdsSteps that should be executed in every AdPipeline run.

***

### requestBidsSteps

> `readonly` **requestBidsSteps**: `RequestBidsStep`[]

Additional requestBidSteps that should be executed in every AdPipeline run.
