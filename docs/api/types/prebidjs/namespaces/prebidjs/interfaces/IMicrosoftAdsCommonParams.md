# Interface: IMicrosoftAdsCommonParams

> Microsoft Ads bid parameters besides the [MicrosoftAdsPlacement](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/type-aliases/MicrosoftAdsPlacement.md).

Video and native are configured through `mediaTypes` and `ortb2`, not through bid params.

## See

https://docs.prebid.org/dev-docs/bidders/msft.html

## Properties

### allow\_smaller\_sizes?

> `readonly` `optional` **allow\_smaller\_sizes**: `boolean`

If true, ads smaller than the values in your ad unit's sizes array will be allowed to serve.
Defaults to false.

***

### banner\_frameworks?

> `readonly` `optional` **banner\_frameworks**: `number`[]

Banner API frameworks supported by the publisher.

#### Example

```ts
[1, 2]
```

***

### ext\_imp\_id?

> `readonly` `optional` **ext\_imp\_id**: `string`

Identifier of an externally generated auction.

#### Example

```ts
'bacbab02626452b097f6030b3c89ac05'
```

***

### ext\_inv\_code?

> `readonly` `optional` **ext\_inv\_code**: `string`

Value used for reporting. Must be registered with Microsoft Monetize before it is logged.

#### Example

```ts
'10039'
```

***

### keywords?

> `readonly` `optional` **keywords**: `string`

Comma-delimited `key=value` pairs, mapped to segment targeting on the buy side.
Unlike AppNexus, every value needs its own key: `key=value1,key=value2`.
A key without a value is allowed.

For keywords that apply to all ad units, use first party data (`ortb2.site.keywords`) instead.

#### Example

```ts
'pet=dog,food,brand=oldroy'
```

***

### pubclick?

> `readonly` `optional` **pubclick**: `string`

Publisher click-tracking URL placeholder. Must be unencoded and last in the URL. Fires only
if the winning creative uses Microsoft Monetize click tracking.

#### Example

```ts
'http://click.adserver.com/'
```

***

### traffic\_source\_code?

> `readonly` `optional` **traffic\_source\_code**: `string`

Identifies the third-party source of this impression.

#### Example

```ts
'my_traffic_source'
```

***

### use\_pmt\_rule?

> `readonly` `optional` **use\_pmt\_rule**: `boolean`

If true, Microsoft Ads will return the net price to Prebid.js after publisher payment rules
have been applied.
