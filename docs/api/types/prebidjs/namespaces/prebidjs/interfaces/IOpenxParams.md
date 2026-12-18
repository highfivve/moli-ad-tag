# Interface: IOpenxParams

> OpenX bid parameters

## See

https://prebid.org/dev-docs/bidders/openx.html

## Properties

### customFloor?

> `readonly` `optional` **customFloor**: `number`

Minimum price in `USD`. customFloor applies to a specific unit. For example,
use the following value to set a $1.50 floor: 1.50

*WARNING:*
Misuse of this parameter can impact revenue

***

### delDomain

> **delDomain**: `string`

OpenX delivery domain provided by your OpenX representative.
example: "PUBLISHER-d.openx.net"

***

### unit

> **unit**: `string`

OpenX ad unit ID provided by your OpenX representative.
example: "1611023122"
