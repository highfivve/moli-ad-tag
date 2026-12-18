# Interface: IAdagioParams

> Adagio bid params

## See

https://docs.prebid.org/dev-docs/bidders/adagio.html

## Properties

### adUnitElementId?

> `readonly` `optional` **adUnitElementId**: `string`

Refers to the adunit html attribute id in a page.

***

### category?

> `readonly` `optional` **category**: `string`

Category of the content displayed in the page.
- max length: 30
- max distinctives values: 50

***

### native?

> `readonly` `optional` **native**: `any`

Partial OpenRTB Native 1.2 request object. Supported fields are:
- context
-plcmttype

#### Example

```ts
`{context: 1, plcmttype: 2}`
```

***

### organizationId

> `readonly` **organizationId**: `string`

Id of the Organization. Handed out by Adagio.

#### Example

```ts
`'1010'`
```

***

### pagetype?

> `readonly` `optional` **pagetype**: `string`

Describes what kind of content will be present in the page.
- max length: 30
- max distinctives values: 50

#### Example

```ts
`'article'`
```

***

### placement

> `readonly` **placement**: `string`

Refers to the placement of an adunit in a page.
Must not contain any information about the type of device.
- max length: 30
- max distinctives values: 10

#### Example

```ts
`'ban_atf'`
```

***

### site

> `readonly` **site**: `string`

Name of the site. Handed out by Adagio.
- max length: 50

#### Example

```ts
`'mysite-com'`
```

***

### splitKeyword?

> `readonly` `optional` **splitKeyword**: `string`

The splitKeyword parameter lets Adagio know that the traffic is eligible to be sent to a Direct Seat using the Optimised Prebid Server offering.
When it’s not included in the configuration, Adagio will only send the traffic to its resellers set up through the Demand Library.

You can pick any value for splitKeyword (30 alphabetic-numeric string with dash and underscore), e.g. ss-pubmatic (standing for server-side pubmatic).
Once communicated to our team, any change made to its value needs to be communicated again (otw. traffic won’t be recognised as eligible for the Optimised Prebid Server offering)

***

### useAdUnitCodeAsAdUnitElementId?

> `readonly` `optional` **useAdUnitCodeAsAdUnitElementId**: `boolean`

If true, "adUnitElementId" must be removed. (Since Prebid.js@4.19)
