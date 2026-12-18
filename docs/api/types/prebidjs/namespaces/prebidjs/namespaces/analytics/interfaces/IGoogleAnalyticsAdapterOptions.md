# Interface: IGoogleAnalyticsAdapterOptions

> Options are deducted from the source code.

## See

[[https://github.com/prebid/Prebid.js/blob/2.33.0/modules/googleAnalyticsAdapter.js]]

## Properties

### enableDistribution?

> `readonly` `optional` **enableDistribution**: `boolean`

enable tracking of distribution metrics (load time, win rate)
default: false

***

### global?

> `readonly` `optional` **global**: `string`

set the global google analytics object if not 'ga'
default: 'ga'

***

### sampling?

> `readonly` `optional` **sampling**: `number`

define the percentage (0 to 1) of samples that should be tracked.

0   =   0%
0.5 =  50%
1   = 100%

default: 100%

***

### trackerName?

> `readonly` `optional` **trackerName**: `string`

the google analytics tracker name
default: 'h5'
