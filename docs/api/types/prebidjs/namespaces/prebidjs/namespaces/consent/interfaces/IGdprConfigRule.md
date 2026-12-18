# Interface: IGdprConfigRule

> > `readonly` `optional` **deferS2Sbidders**: `boolean`

## Properties

### deferS2Sbidders?

If true, allows s2s bidders to bypass vendor consent check and delegate it to server.
Applies only to basicAds rule.

#### Default

```ts
false
```

***

### enforcePurpose

> `readonly` **enforcePurpose**: `boolean`

Determines whether to enforce the purpose consent or not. The default in Prebid.js 3.x is not to enforce
purposes. The plan for Prebid.js 4.0 is to enforce consent for Purpose 1 and no others.

***

### enforceVendor

> `readonly` **enforceVendor**: `boolean`

Determines whether to enforce vendor signals for this purpose or not. The default in Prebid.js 3.x is not to
enforce vendor signals. The plan for Prebid.js 4.0 to enforce signals for Purpose 1 and no others.

***

### purpose

> `readonly` **purpose**: `"storage"` \| `"basicAds"` \| `"measurement"` \| `"personalizedAds"`

Supported values:
- "storage" (Purpose 1)
- "basicAds" (Purpose 2)
- "personalizedAds" (Purpose 4)
- "measurement" (Purpose 7)

***

### softVendorExceptions?

> `readonly` `optional` **softVendorExceptions**: `string`[]

Defines a list of biddercodes or module names that are exempt from the checking vendor signals for this purpose.

Unlike with vendorExceptions, Purpose consent is still checked.
Note: Prebid.org recommends working with a privacy lawyer before making enforcement exceptions for any vendor.

#### Example

```js
[“bidderA”, “userID-module-B”]
```

***

### vendorExceptions?

> `readonly` `optional` **vendorExceptions**: `string`[]

Defines a list of biddercodes or module names that are exempt from the enforcement of this Purpose.

The vendorExceptions list is based on Prebid.js biddercodes instead of Global Vendor List (GVL) IDs,
i.e. "rubicon" instead of "52". This was done to accomodate Prebid.js modules and adapters that don't have
GVL IDs.

#### Example

```js
["bidderA", "userID-module-B"]
```
