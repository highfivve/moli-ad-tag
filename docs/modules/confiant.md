# confiant

> Confiant is an ad fraud detection and blocking solution. It supports gpt and prebid.

# [Confiant](https://www.confiant.com/)

## Integration

In your `index.ts` import confiant and register the module.

```js
import { Confiant } from '@highfivve/module-confiant';
moli.registerModule(new Confiant({
  assetUrl: 'https://confiant-integrations.global.ssl.fastly.net/yqnNhQYNEfv8ldKXnwevFDx_IRM/gpt_and_prebid/config.js'
}));
```

### Alternative integration

A publisher can also decided to integrated it directly in the head with

```html
<head>
    <script async src="https://confiant-integrations.global.ssl.fastly.net/yqnNhQYNEfv8ldKXnwevFDx_IRM/gpt_and_prebid/config.js"></script>
</head>
```

## Resources

- [Confiant Dashboard](https://app.confiant.com/)

## Functions

### createConfiant()

> **createConfiant**(): `IModule`

## Confiant Ad Fraud Protection

Confiant blocks malicious ads.

#### Returns

`IModule`
