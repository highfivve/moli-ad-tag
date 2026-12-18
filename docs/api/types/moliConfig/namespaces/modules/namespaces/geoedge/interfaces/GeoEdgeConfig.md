# Interface: GeoEdgeConfig

> > `readonly` `optional` **advs**: [`GeoEdgeFilter`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/geoedge/type-aliases/GeoEdgeFilter.md)

## Properties

### advs?

Filter GAM advertiser ids. Use `exclude` as a key and set it to `true` if you want to
exclude advertisers instead of including them.

In case you don't want to limit the demand sources monitored, you can leave those objects empty.

***

### pbGlobal?

> `readonly` `optional` **pbGlobal**: `string`

To support any of the Prebid-compatible Header Bidding Libraries, you can set the name of
the module here.

***

### pubIds?

> `readonly` `optional` **pubIds**: [`GeoEdgeFilter`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/geoedge/type-aliases/GeoEdgeFilter.md)

Should be used in case you would like to monitor only AdX/AdSense connected to your Google Ad Manager account.
These id's need to be set under 'pubIds' (with the entire `ca-pub-xx…` string):

In case you don't want to limit the demand sources monitored, you can leave those objects empty.
