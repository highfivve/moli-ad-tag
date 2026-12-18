# Interface: IRenderer

> Prebid.js will select the renderer used to display the outstream video in the following way:

1. If a renderer is associated with the Prebid adUnit, it will be used to display any outstream demand
   associated with that adUnit. Below, we will provide an example of an adUnit with an associated renderer.
2. If no renderer is specified on the Prebid adUnit, Prebid will invoke the renderer
   associated with the winning (or selected) demand partner video bid.

Since not all demand partners return a renderer with their video bid responses,
we recommend that publishers associate a renderer with their Prebid video adUnits, if possible.

## See

https://prebid.org/dev-docs/show-outstream-video-ads.html

## Properties

### backupOnly?

> `readonly` `optional` **backupOnly**: `boolean`

Optional field, if set to true, buyer or adapter renderer will be preferred.
Default is true.

***

### options?

> `readonly` `optional` **options**: `any`

NOTE: we only want publishers that offer us url and renderer, but we want to keep this possibility open

For demand partners that return a renderer with their video bid responses.
This configuration is bidder specific and may include options for e.g. skippability, player size and ad text.

***

### render()

> `readonly` **render**: (`bid`) => `void`

A function that tells Prebid.js how to invoke the renderer script.

#### Parameters

• **bid**: `any`

#### Returns

`void`

***

### url

> `readonly` **url**: `string`

Points to a file containing the renderer script.
