# Interface: IOguryParams

> - https://docs.prebid.org/dev-docs/bidders/ogury.html
>  - https://ogury-ltd.gitbook.io/mobile-web/header-bidding/ogury-prebid.js-adapter-integration

## See

## Properties

### adSlotSelector?

> `readonly` `optional` **adSlotSelector**: `string`

You may choose to initially embed the header ad inside a predefined ad slot

#### See

https://ogury-ltd.gitbook.io/mobile-web/header-bidding/ogury-prebid.js-adapter-integration#customize-header-ad-position

***

### adUnitId

> `readonly` **adUnitId**: `string`

Your ad unit id configured with Ogury

#### Example

```ts
'2c4d61d0-90aa-0139-0cda-0242ac120004'
```

***

### assetKey

> `readonly` **assetKey**: `string`

The asset key provided by Ogury

#### Example

```ts
'OGY-CA41D116484F'
```

***

### gravity?

> `readonly` `optional` **gravity**: `"TOP_LEFT"` \| `"TOP_RIGHT"` \| `"TOP_CENTER"` \| `"BOTTOM_LEFT"` \| `"BOTTOM_RIGHT"` \| `"BOTTOM_CENTER"` \| `"CENTER"`

The area based on which the thumbnail will be positioned.

This value is ignored if the gravity is set to `CENTER`, `TOP_CENTER` or `BOTTOM_CENTER`

#### Default

`BOTTOM_CENTER`

#### See

https://ogury-ltd.gitbook.io/mobile-web/header-bidding/ogury-prebid.js-adapter-integration#customize-thumbnail-ad-position

***

### headerSelector?

> `readonly` `optional` **headerSelector**: `string`

The headerSelector param has to be set with the identifier of your page's header. For example, if your header is defined by

```html
<header id="page-header-id" class="page-header-class">My Home page</header>
```

#### Example

```ts
'#page-header-id'
```

#### See

https://ogury-ltd.gitbook.io/mobile-web/header-bidding/ogury-prebid.js-adapter-integration#customize-header-ad-position

***

### headerStickiness?

> `readonly` `optional` **headerStickiness**: `"STICKY"` \| `"NON_STICKY"`

The headerStickiness param has to be set with the header type of your page. For the moment we supported only
two types of header `STICKY` or `NON_STICKY`.

#### Default

`STICKY`

#### See

https://ogury-ltd.gitbook.io/mobile-web/header-bidding/ogury-prebid.js-adapter-integration#customize-header-ad-position

***

### skipSizeCheck?

> `readonly` `optional` **skipSizeCheck**: `boolean`

Undocumented parameter

#### Default

```ts
false
```

***

### xMargin?

> `readonly` `optional` **xMargin**: `number`

distance on the x axis from the gravity area to thumbnail. Value must be in px.

#### Default

```ts
20
```

***

### yMargin?

> `readonly` `optional` **yMargin**: `number`

distance on the y axis from the gravity corner to thumbnail. Value must be in px.

This value is ignored if the gravity is set to `CENTER`

#### Default

```ts
20
```
