# Interface: IPubstackConfig

> > `readonly` `optional` **adUnitName**: `string`

## Properties

### adUnitName?

By default, the integration uses the adUnitCode defined in the Ad Unit.
If you want Pubstack to use another name, you just have to provide the desired value through
the `pubstack.adUnitName` property.

This feature is very useful when a site implements a lazy-loading or a refresh strategy.
The following example shows you how to set a custom name, whatever the ad unit code is.

#### See

https://pubstack.freshdesk.com/support/solutions/articles/48000965702-how-to-custom-ad-unit-name-

***

### adUnitPath?

> `readonly` `optional` **adUnitPath**: `string`

This is required for Google Ad Manager integration.

Within the Prebid configuration (client-side), every prebid adUnit must be matched with a GAM adUnit,
so that we can display the corresponding AdX revenue in Pubstack. In order to do that, you need to
add the field "pubstack"."adUnitPath" to all ad units. This adUnitPath must be constructed* as such:

  `/networkId/top_level1/level2/level3` (same as the DFP adUnitPath)

#### See

https://pubstack.freshdesk.com/support/solutions/articles/48000965600-how-to-implement-google-adx-

***

### tags?

> `readonly` `optional` **tags**: `string`[]

Allows the publisher to push arbitrary dimensions to pubstack.
Can only be used with coordination of pubstack so the data can actually be used.
