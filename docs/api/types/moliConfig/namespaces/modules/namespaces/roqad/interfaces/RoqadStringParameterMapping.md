# Interface: RoqadStringParameterMapping

> A ROQAD Parameter Mapping that reads one key-value and writes it as a string URL parameter.

Multi-valued key-values (arrays) are sent as a comma-separated list, with every element
URL-encoded individually. Empty elements are dropped before joining.

Empty values never reach the sync URL - the parameter is omitted entirely instead of being
sent empty. Values that are sent are not trimmed.

## Example

```json
{ "roqadValueType": "string", "key": "channel", "parameter": "category", "defaultValue": "none" }
```

## Properties

### defaultValue?

> `readonly` `optional` **defaultValue**: `string`

Value used if the key-value is empty - not set, `null`, a blank string, an empty array
or an array whose elements are all blank.

If not set, or blank itself, the parameter is omitted in that case.

***

### key

> `readonly` **key**: `string`

The key-value key to read. Targeting key-values (`targeting.keyValues` in the config) and
runtime key-values (`moli.setTargeting`) are merged; runtime key-values take precedence.

***

### parameter

> `readonly` **parameter**: `string`

The name of the URL parameter that is sent to ROQAD.

***

### roqadValueType

> `readonly` **roqadValueType**: `"string"`

Discriminator for the mapping type. Currently only `string` exists.
