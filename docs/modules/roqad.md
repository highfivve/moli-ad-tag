# roqad

> Performs the ROQAD Cookie Sync once per `requestAds()` cycle after consent was given. All page
> data is passed to ROQAD as query parameters on the sync URL.

# [ROQAD](https://roq.ad/) Cookie Sync

ROQAD belongs to the zeotap family, but is a separate integration. Do not configure it through
the zeotap module.

## Integration

In your `index.ts` import the module and register it.

```js
import { createRoqad } from '@highfivve/ad-tag/ads/modules/roqad';
moli.registerModule(createRoqad());
```

## Configuration

```json
{
  "modules": {
    "roqad": {
      "enabled": true,
      "zdid": "1234",
      "publisherName": "example-publisher",
      "syncMethod": "pixel",
      "mappingDefinitions": [
        { "roqadValueType": "string", "key": "channel", "parameter": "category", "defaultValue": "none" },
        { "roqadValueType": "string", "key": "tags", "parameter": "interests" }
      ]
    }
  }
}
```

### Sync methods

| `syncMethod`       | How                                                                          |
| ------------------ | ---------------------------------------------------------------------------- |
| `mapper` (default) | Loads `https://zd.rqtrk.eu/mapper.js` as a script tag. The script reads the  |
|                    | TCF consent from the CMP itself.                                             |
| `pixel`            | Loads `https://zd.rqtrk.eu/` in a hidden iframe (`#h5v-roqad-sync`) and      |
|                    | passes the TCF consent as URL parameters.                                    |

### Fixed parameters

| Parameter        | Value                                                                       |
| ---------------- | --------------------------------------------------------------------------- |
| `zdid`           | `zdid` from the module config                                               |
| `env`            | always `mWeb`. ROQAD only supports `mWeb` for website calls and does not    |
|                  | process `desktop`.                                                          |
| `eventType`      | always `pageview`                                                           |
| `publisher_name` | `publisherName` from the module config                                      |
| `partner_dom`    | the page URL, see `partnerDom` below                                        |
| `ctry`           | the country as ISO 3166-1 alpha-2 code, uppercased. `targeting.geo.country` |
|                  | if set, otherwise the country detected from the browser timezone. Omitted   |
|                  | if it is no alpha-2 code, so ROQAD derives it from the request IP.          |
| `z_e_sha2_l`     | `audience.hem.sha256BasicNormalized`, falls back to `audience.hem.sha256`.  |
|                  | Omitted if neither is set.                                                  |

### Page URL (`partner_dom`)

| `partnerDom`     | Sent                                                                        |
| ---------------- | --------------------------------------------------------------------------- |
| `path` (default) | origin and path, e.g. `https://www.example.com/news/article`. Query string  |
|                  | and fragment are dropped, as they may carry user data such as `token` or    |
|                  | `user_id` that ROQAD must not receive.                                      |
| `href`           | `window.location.href` - the full page URL incl. query string and fragment  |

Any other value is treated as `path`, so a typo in the config never sends the query string.
With `path`, credentials in the URL (`https://user:pass@...`) are never sent either. Each sync
sends the URL at the time of the `requestAds()` call, see single page applications below.

```json
{
  "modules": {
    "roqad": {
      "enabled": true,
      "zdid": "1234",
      "publisherName": "example-publisher",
      "partnerDom": "href",
      "mappingDefinitions": []
    }
  }
}
```

The `pixel` sync method additionally sends the consent parameters

| Parameter      | Value                                                                         |
| -------------- | ----------------------------------------------------------------------------- |
| `cmp`          | always `1`                                                                    |
| `gdpr`         | `1` if GDPR applies, `0` if it does not apply. Omitted if unknown.            |
| `gdpr_consent` | the TCF consent string. Omitted if empty.                                     |
| `uc`           | always `1_2`                                                                  |

### Parameter mappings

Each entry in `mappingDefinitions` reads one key-value and sends it as one URL parameter.
Targeting key-values from the config and runtime key-values (`moli.setTargeting`) are merged,
runtime key-values win. Array values are sent comma-separated. If the value is empty, the
`defaultValue` is used, or the parameter is omitted.

### Empty parameters

A parameter whose value is `null`, `undefined`, an empty or whitespace-only string or an empty
array is omitted from the sync URL entirely - there is no `param=` left behind. This applies to
the fixed parameters, the parameter mappings and the consent parameters alike, and to a
mapping's `defaultValue` itself: a blank default omits the parameter.

Empty array elements are dropped before joining, so `['news', '', 'sport']` is sent as
`news,sport`. An array without a single non-empty element falls back to the `defaultValue` or
is omitted.

Emptiness is tested on the trimmed value, but values that are sent go out untrimmed - moli does
not rewrite publisher data.

### Configuration errors

A blank `zdid` or `publisherName` is a configuration error: ROQAD cannot attribute such a sync,
so the module is not activated and logs an error instead of firing a request. `enabled: true`
therefore does not imply that the module runs.

### Geo

The country is resolved per field: the configured `targeting.geo.country` wins, otherwise the
country detected from the browser timezone is used. Label resolution in `moli.ts` falls back as
a whole object instead.

## See

docs/adr/0015-roqad-resolves-geo-locally-with-per-field-precedence.md

### Consent

If GDPR applies, vendor consent for ROQAD (4) and zeotap (301) and consent for purpose 1 are
required. Without GDPR the sync always runs. This applies to both sync methods.

### Single page applications

The sync runs once per `requestAds()` cycle, i.e. once per page load and once per virtual page
view in a single page application. Lazy loading and slot refreshes do not trigger a sync.

Use `syncMethod: 'pixel'` for single page applications. The previous iframe is removed before
each sync, so there is always at most one. With `mapper` every sync leaves a script tag and a
`<div>` added by ROQAD in the page.

## Functions

### createRoqad()

> **createRoqad**(): `IModule`

Creates the ROQAD Cookie Sync module.

#### Returns

`IModule`

#### See

modules.roqad.RoqadModuleConfig
