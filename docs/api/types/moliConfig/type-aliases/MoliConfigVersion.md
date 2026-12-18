# Type Alias: MoliConfigVersion

> > **MoliConfigVersion**: `object`

## Type declaration

### identifier

> `readonly` **identifier**: `string`

The version identifier including the variant if present. e.g. "1" or "1_a"

### versionNumber

> `readonly` **versionNumber**: `number`

The version number

### versionVariant?

> `readonly` `optional` **versionVariant**: `string`

Optional AB-test variant.
Is defined when the moliConfig version belongs to an A/B test variant. Otherwise it's the main variant
