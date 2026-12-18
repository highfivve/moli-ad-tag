# Type Alias: EmetriqMappingDefinition

> > **EmetriqMappingDefinition**: `object`

## Type declaration

### key

> `readonly` **key**: `string`

key matching a key-value in the targeting object, that contains the param
value for emetriq.

string arrays will be mapped to a single, comma separated string.

If a key is not available in the targeting map, it will be ommited.

### param

> `readonly` **param**: `EmetriqCustomParam`

custom parameter provided to emetriq
