# Interface: IIntentIqAdditionalParam

> A single custom parameter appended to IntentIQ request and report URLs.

## See

https://github.com/prebid/Prebid.js/blob/master/libraries/intentIqUtils/handleAdditionalParams.ts

## Properties

### destination

> `readonly` **destination**: (`0` \| `1`)[]

Whether to send the parameter with, in order, the sync request, the VR request and the win
report. Each entry is 1 to send and 0 to omit.

***

### parameterName

> `readonly` **parameterName**: `string`

Name of the parameter, sent prefixed with `agp_`.

***

### parameterValue

> `readonly` **parameterValue**: `string` \| `number`

Value to assign to the parameter.
