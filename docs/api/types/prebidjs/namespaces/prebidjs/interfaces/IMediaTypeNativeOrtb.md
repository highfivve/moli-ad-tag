# Interface: IMediaTypeNativeOrtb

> > `readonly` `optional` **adTemplate**: `string`

## Properties

### adTemplate?

Used in the ‘AdUnit-Defined Creative Scenario’, this value controls the Native template right in the page.

#### See

https://docs.prebid.org/prebid/native-implementation.html#3-prebidjs-native-adunit-overview

***

### ortb

> `readonly` **ortb**: [`IOrtbNativeSpecs`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/interfaces/IOrtbNativeSpecs.md)

OpenRTB configuration of the Native assets in the 1.2 native specs.

#### See

https://docs.prebid.org/prebid/native-implementation.html#3-prebidjs-native-adunit-overview

***

### rendererUrl?

> `readonly` `optional` **rendererUrl**: `string`

Used in the ‘Custom Renderer Scenario’, this points to javascript code that will produce the Native template.

#### See

https://docs.prebid.org/prebid/native-implementation.html#3-prebidjs-native-adunit-overview

#### Example

```ts
‘https://host/path.js’
```

***

### sendTargetingKeys?

> `readonly` `optional` **sendTargetingKeys**: `boolean`

DEPRECATED
Defines whether or not to send the hb_native_ASSET targeting keys to the ad server. Defaults to `false`.

#### See

https://docs.prebid.org/prebid/native-implementation.html#3-prebidjs-native-adunit-overview
