# Interface: IGdprConfig

> A page needs to define configuration rules about how Prebid.js should enforce each in-scope activity

## See

 - https://docs.prebid.org/dev-docs/modules/consentManagement.html
 - http://prebid.org/dev-docs/modules/gdprEnforcement.html

## Properties

### allowAuctionWithoutConsent?

> `readonly` `optional` **allowAuctionWithoutConsent**: `boolean`

A setting to determine what will happen when obtaining consent information from the CMP fails;
either allow the auction to proceed (true) or cancel the auction (false). Default is true

***

### cmpApi?

> `readonly` `optional` **cmpApi**: `"iab"`

The ID for the CMP in use on the page. Default is 'iab'

***

### defaultGdprScope?

> `readonly` `optional` **defaultGdprScope**: `boolean`

Defines what the gdprApplies flag should be when the CMP doesn’t respond in time or the static
data doesn’t supply. D

#### Default

`false`

***

### rules?

> `readonly` `optional` **rules**: [`IGdprConfigRule`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/consent/interfaces/IGdprConfigRule.md)[]

Lets the publisher override the default behavior.

#### See

https://docs.prebid.org/dev-docs/modules/gdprEnforcement.html

***

### timeout?

> `readonly` `optional` **timeout**: `number`

Length of time (in milliseconds) to allow the CMP to perform its tasks before aborting the process.

#### Default

`10000` ms
