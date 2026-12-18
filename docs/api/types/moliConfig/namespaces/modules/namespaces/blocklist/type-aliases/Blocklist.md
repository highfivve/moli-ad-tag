# Type Alias: Blocklist

> > **Blocklist**: `object`

## Type declaration

### labels?

> `readonly` `optional` **labels**: [`BlocklistLabelEntry`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/blocklist/type-aliases/BlocklistLabelEntry.md)[]

Configuration to set labels dynamically during the ad pipeline run.
See [[BlocklistLabelEntry]] for more information.

### urls

> `readonly` **urls**: [`BlocklistEntry`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/blocklist/type-aliases/BlocklistEntry.md)[]

A list of blocklisted urls.

The urls are matched against the ad request url and if a match is found, the ad pipeline
run is

- either aborted (if the mode is `block`)
- or a key value is set (if the mode is `key-value`)
