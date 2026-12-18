# Type Alias: BlocklistLabelEntry

> > **BlocklistLabelEntry**: `object`

A label blocklist entry that can be used to set a label dynamically during an ad pipeline run.

## Use cases

Labels control various aspects of the ad pipeline, such as:
- ad slots that can be requested
- size configs that can be applied
- bidders that are active

Adding labels dynamically based on url patterns allows us to control those aspects dynamically
through the ad tag configuration.

## Type declaration

### label

> `readonly` **label**: `string`

The label that is set if the url matches the label blocklist entry

### matchType

> `readonly` **matchType**: `"regex"` \| `"contains"` \| `"exact"`

Defines how the pattern should be matched against the url

- `regex` - transform the pattern into a regex and runs `regex.test(url)`
- `contains` - checks if the url contains the given pattern string
- `exact` - checks if the url exactly matches the given pattern string

### pattern

> `readonly` **pattern**: `string`

The regex pattern for the complete href of the page

### reverseMatch?

> `readonly` `optional` **reverseMatch**: `boolean`

If set to true, the pattern is matched in reverse, meaning that if the url does not match the pattern,
the label will be set.

This is useful for adding labels to all urls with certain exceptions, like the homepage or
a login page.
