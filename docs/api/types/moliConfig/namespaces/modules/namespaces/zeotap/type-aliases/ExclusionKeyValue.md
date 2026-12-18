# Type Alias: ExclusionKeyValue

> > **ExclusionKeyValue**: `object`

Used to specify key/value pairs that will disable data collection (i.e. disable loading the Zeotap script).

For example, if you want to disable data collection on sensitive content like medical content, the respective
ExclusionKeyValue object could look like this:

```ts
const excludeMedical: ExclusionKeyValue = {
  keyValueKey: 'contentType',
  disableOnValue: 'MedicalTopic'
}
```

## Type declaration

### disableOnValue

> **disableOnValue**: `string`

### keyValueKey

> **keyValueKey**: `string`
