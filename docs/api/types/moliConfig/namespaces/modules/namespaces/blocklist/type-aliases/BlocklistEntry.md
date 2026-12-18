# Type Alias: BlocklistEntry

> > **BlocklistEntry**: `object`

## Type declaration

### matchType

> `readonly` **matchType**: `"regex"` \| `"contains"` \| `"exact"`

Defines how the pattern should be matched against the url

- `regex` - transform the pattern into a regex and runs `regex.test(url)`
- `contains` - checks if the url contains the given pattern string
- `exact` - checks if the url exactly matches the given pattern string

### pattern

> `readonly` **pattern**: `string`

A regex pattern for the complete href of the page
