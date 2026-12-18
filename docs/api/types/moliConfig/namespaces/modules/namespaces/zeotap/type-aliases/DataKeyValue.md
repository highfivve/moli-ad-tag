# Type Alias: DataKeyValue

> > **DataKeyValue**: `object`

Used to specify which keys to extract from moli's targeting (key/value pairs) and which key then to use in the
Zeotap request URL.

For example, if you want to transfer a key/value pair with the key `xyz` to Zeotap under the name `abc`, the
respective DataKeyValue object would be:

```ts
const transferXyz: DataKeyValue = {
  keyValueKey: 'xyz',
  parameterKey: 'abc'
}
```ts

## Type declaration

### keyValueKey

> **keyValueKey**: `string`

### parameterKey

> **parameterKey**: `string`
