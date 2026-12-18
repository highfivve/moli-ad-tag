# Interface: IUnifiedIdProviderParams

> > `readonly` `optional` **partner**: `string`

## Properties

### partner?

This is the partner ID value obtained from registering with The Trade Desk
or working with a Prebid.js managed services provider.

#### Example

```ts
"myTtdPid"
```

***

### url?

> `readonly` `optional` **url**: `string`

If specified for UnifiedId, overrides the default Trade Desk URL.

#### Example

```ts
"https://unifiedid.org/somepath?args"
```

***

### value?

> `readonly` `optional` **value**: `object`

Used only if the page has a separate mechanism for storing the Unified ID. The value is an object
 containing the values to be sent to the adapters. In this scenario, no URL is called and nothing
 is added to local storage

#### tdid

> `readonly` **tdid**: `string`

#### Example

```json
{"tdid": "D6885E90-2A7A-4E0F-87CB-7734ED1B99A3"}
```
