# Interface: ICriteoParams

> Criteo bid parameters. There is no public available documentation. All information was
> gathered from the prebid.js criteo adapter implementation.

## See

https://github.com/prebid/Prebid.js/blob/master/modules/criteoBidAdapter.js

## Properties

### networkId

> `readonly` **networkId**: `number`

Required for all new criteo implementations

***

### pubid?

> `readonly` `optional` **pubid**: `string`

The publisherId must either be set through this property or in the `ortb2.site.publisher.id`
object that is sent to Criteo. Prefer the `ortb2.site.publisher.id` object, as it leaves
less room for error and fixes are applied globally.

***

### publisherSubId?

> `readonly` `optional` **publisherSubId**: `string`

Used for reporting: we use de div-id here.

***

### uid?

> `readonly` `optional` **uid**: `number`

Ad Unit ID
Example: 8888
integer

***

### zoneId?

> `readonly` `optional` **zoneId**: `number`

Included for legacy integrations that require a zone id.
