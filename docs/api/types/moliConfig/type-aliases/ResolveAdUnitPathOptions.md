# Type Alias: ResolveAdUnitPathOptions

> > **ResolveAdUnitPathOptions**: `object`

## Type declaration

### removeNetworkChildId?

> `readonly` `optional` **removeNetworkChildId**: `boolean`

If set to true then the networkChildId will be removed from the ad unit path.
E.g.

```
/123,456/content_1`
```

```
/123/content_1`
```

default: `false`
