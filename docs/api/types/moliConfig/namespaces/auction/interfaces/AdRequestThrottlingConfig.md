# Interface: AdRequestThrottlingConfig

> > `readonly` **enabled**: `boolean`

## Properties

### enabled

enable or disable this feature

***

### includedDomIds?

> `optional` **includedDomIds**: `string`[]

optional list of ad dom ids that should be included in the ad request throttling
if not set, all ad slot requests will be throttled

***

### throttle

> **throttle**: `number`

the time in seconds that has to pass before a slot can be requested again
