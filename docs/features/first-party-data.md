# First Party Data

> First party data is data the publisher knows about the page and the user: what the page is about
> (category, tags, keywords), what kind of client it runs on, and — for logged-in users — a hashed
> email address. Moli can pass this data to data partners (DMPs) through **first party data
> modules**. Each module loads the partner's script or tracking pixel and translates moli's page
> data into the parameters that partner expects.

All modules described here read the same moli data sources:

- **Targeting key-values from the config** — `targeting.keyValues` in the `MoliConfig`
  (see [Targeting](https://highfivve.github.io/moli-ad-tag/docs/features/targeting.md)).
- **Runtime key-values** — set on the page via `moli.setTargeting(key, value)` or
  `moli.setConfig({ targeting })` (see [setConfig()](https://highfivve.github.io/moli-ad-tag/docs/features/set-config.md)).
- **Labels** — e.g. the `mobile` label from the size config or `addLabel()`
  (see [Labels](https://highfivve.github.io/moli-ad-tag/docs/features/labels.md)).
- **Audience** — hashed emails set via `moli.setAudience(...)` or `moli.setConfig({ audience })`.
- **Geo** — `targeting.geo` in the `MoliConfig`, with the browser timezone as fallback. Currently
  only the `roqad` module sends it (as [`ctry`](#roqad-country)).
- **ortb2** — `targeting.ortb2` in the `MoliConfig`, with the per-page half set via
  `moli.setConfig({ ortb2 })`. This is where page *content* lives; the
  [`prebid-first-party-data`](#prebid-first-party-data) module forwards it to the prebid bidders.

Which data a module sends is configured per module in `modules.<configKey>`. The sections below
describe, per module, which config fields map which moli data into which partner parameter.

## Overview

| Module    | Data sent                                                                                              | Mapping mechanism                                                                                              | Consent (if GDPR applies)                     |
| --------- | ------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------- | --------------------------------------------- |
| `roqad`   | Sync URL query parameters: fixed parameters, geo country, `audience.hem` hashed email, mapped key-values | `mappingDefinitions`: key-value `key` → URL `parameter`, optional `defaultValue`. Config + runtime key-values. | Vendors 4 (ROQAD) and 301 (zeotap), purpose 1 |
| `zeotap`  | Script URL query parameters: mapped key-values, `countryCode`, `hashedEmailAddress` from module config | `dataKeyValues`: `keyValueKey` → `parameterKey`; `exclusionKeyValues` block loading. Config key-values only.   | Vendor 301, purposes 1, 3, 4, 5, 6, 7, 9, 10  |
| `emetriq` | Web: `window._enqAdpParam`. App: tracking pixel parameters. Optional login event with hashed email.    | `customMappingDefinition`: key-value `key` → custom parameter `param` (`c_…`). Config + runtime key-values.    | Vendor 213                                    |

All three modules are enabled through `modules.<configKey>.enabled`. Like every module, the config supports
[module config overrides](https://highfivve.github.io/moli-ad-tag/docs/features/module-config-overrides.md).

## Integration

Each module is registered before `moli.configure(...)` is called. When you build the ad tag with
`bundle.ts`, add the module name to the bundle's module list — the name is the bundle entry file
in `ad-tag/source/ts/bundle/`.

| Module    | Bundle entry | Factory           |
| --------- | ------------ | ----------------- |
| `roqad`   | `roqad`      | `createRoqad()`   |
| `zeotap`  | `zeotap`     | `createZeotap()`  |
| `emetriq` | `emetriq`    | `createEmetriq()` |

```json title="bundles/my-bundle.json"
{
  "description": "Bundle with first party data modules",
  "modules": ["roqad", "emetriq", "configureFromEndpoint"]
}
```

If you build your own entry point instead, register the module manually:

```ts
import { createRoqad } from '@highfivve/ad-tag/ads/modules/roqad';

moli.registerModule(createRoqad());
```

## prebid-first-party-data {#prebid-first-party-data}

Unlike the three DMP modules below, this module does not talk to a partner of its own. It builds
the OpenRTB 2.6 object that prebid hands to **every** bidder, via `pbjs.setConfig({ ortb2 })`.

### Sources and precedence {#prebid-fpd-precedence}

The object is merged from three layers, listed in **increasing** precedence — a later layer wins
on a conflicting scalar, arrays are concatenated in this order:

| # | Layer | Where it comes from |
|---|-------|---------------------|
| 1 | `targeting.ortb2` | the publisher's static page content in the `MoliConfig` |
| 2 | `modules.prebidFirstPartyData.staticPrebidFirstPartyData` | this module's own config |
| 3 | whatever prebid already holds | `pbjs.readConfig().ortb2` |

The module's own config outranks `targeting.ortb2` because it is the more specific statement of
intent for a publisher who sets both.

On top of the merged object the module layers the IAB category mappings read from key-values
(`gptTargetingMappings`), which is a separate mechanism and is unaffected by `targeting.ortb2`.

Two consequences of that layering are worth knowing if you put categories or content data in
`targeting.ortb2`:

- `site.cat` / `site.pagecat` / `site.sectioncat` entries from `targeting.ortb2` participate in
  the de-duplication, so a category you set in both places appears once.
- `site.content.data` entries whose `name` equals the configured `iabDataProviderName` are
  dropped, because the module clears that provider's rows before writing its own. Use a different
  `name` for your own data rows.

```ts
const moliConfig: Moli.MoliConfig = {
  slots: [ /* ... */ ],
  targeting: {
    keyValues: {},
    // highlight-start
    ortb2: {
      site: {
        content: {
          title: 'How do I bake sourdough bread?',
          producer: { name: 'baker42' },
          language: 'de'
        }
      }
    }
    // highlight-end
  },
  modules: {
    prebidFirstPartyData: {
      enabled: true,
      staticPrebidFirstPartyData: { site: { mobile: 1, privacypolicy: 1 } },
      gptTargetingMappings: { iabV2: 'iab_v2' },
      iabDataProviderName: 'example.com'
    }
  }
};
```

A publisher who sets neither `targeting.ortb2` nor `staticPrebidFirstPartyData` sees exactly the
behaviour they had before — the extra layer merges nothing.

### Only the static half reaches the bidders

`targeting.ortb2` from the configuration is forwarded. The runtime half set via
`moli.setConfig({ ortb2 })` is **not** — it is readable through `moli.getPageTargeting().ortb2`
and over the [bridge](https://highfivve.github.io/moli-ad-tag/docs/features/passback.md), but it does not reach the bidders. Wiring the runtime half
into prebid changes what every bidder sees on every page and is a decision taken separately.

:::caution
Whatever goes into `targeting.ortb2` goes to every prebid bidder in every bid request. Treat it
as page content, not as a place for anything user-identifying.
:::

## ROQAD

The `roqad` module performs the ROQAD Cookie Sync once per `requestAds()` cycle - once per page
load, and once per virtual page view in a [single page application](#roqad-spa). All page data is
passed to ROQAD as query parameters on the sync URL.

ROQAD belongs to the zeotap family and shares some parameter names (e.g. `z_e_sha2_l`), but it is a
separate integration. Do not configure ROQAD through the `zeotap` module.

### Configuration

```json
{
  "modules": {
    "roqad": {
      "enabled": true,
      "zdid": "1234",
      "publisherName": "example-publisher",
      "syncMethod": "mapper",
      "mappingDefinitions": [
        {
          "roqadValueType": "string",
          "key": "channel",
          "parameter": "category",
          "defaultValue": "none"
        },
        { "roqadValueType": "string", "key": "tags", "parameter": "interests" }
      ]
    }
  }
}
```

| Field                | Description                                                                         |
| -------------------- | ----------------------------------------------------------------------------------- |
| `zdid`               | The ROQAD / zeotap data source id. Sent as `zdid`. Must not be blank.               |
| `publisherName`      | The publisher name as agreed with ROQAD. Sent as `publisher_name`. Must not be blank. |
| `syncMethod`         | _optional_ `mapper` (default) or `pixel`. See [below](#roqad-sync-method).          |
| `partnerDom`         | _optional_ `path` (default) or `href`. See [below](#roqad-page-url).                |
| `mappingDefinitions` | Mappings from key-values to additional URL parameters. See [below](#roqad-mapping). |

### Sync method {#roqad-sync-method}

| `syncMethod`       | Description                                                                                                                                                                                                                          |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `mapper` (default) | Loads ROQAD's `mapper.js` (`https://zd.rqtrk.eu/mapper.js`) as a script tag. The script reads the TCF consent from the CMP itself.                                                                                                   |
| `pixel`            | Loads the sync URL (`https://zd.rqtrk.eu/`) directly in a hidden iframe with the id `h5v-roqad-sync`, appended to `document.body`. moli passes the TCF consent as [URL parameters](#roqad-consent-parameters). Recommended for SPAs. |

Both methods send the same [fixed parameters](#roqad-fixed-parameters) and
[parameter mappings](#roqad-mapping).

### Fixed parameters {#roqad-fixed-parameters}

These parameters are always set by the module and are not configurable as mappings.

| Parameter        | Value                                                                                                   |
| ---------------- | ------------------------------------------------------------------------------------------------------- |
| `zdid`           | `zdid` from the module config                                                                           |
| `env`            | always `mWeb`. ROQAD only supports `mWeb` for website calls and does not process `desktop`.             |
| `eventType`      | always `pageview`                                                                                       |
| `publisher_name` | `publisherName` from the module config                                                                  |
| `partner_dom`    | The page URL. Origin and path by default. See [below](#roqad-page-url).                                 |
| `ctry`           | The country as an uppercase ISO 3166-1 alpha-2 code. See [below](#roqad-country).                       |
| `z_e_sha2_l`     | `audience.hem.sha256BasicNormalized`, falling back to `audience.hem.sha256`. Omitted if neither is set. |

ROQAD hashes email addresses without Gmail-specific rules. Provide the SHA-256 hash of the
_basic-normalised_ email address (only trimmed and lower-cased) as `sha256BasicNormalized`:

```ts
window.moli.que.push(function (moli) {
  // ' John.Doe+news@Gmail.com ' -> 'john.doe+news@gmail.com' -> sha256
  moli.setConfig({
    audience: { hem: { sha256BasicNormalized: '<sha256 hex>', sha256: '<sha256 hex>' } }
  });
});
```

If only `sha256` is set, that value is sent instead. For non-Gmail addresses (and Gmail addresses
without `.` or `+suffix`) both hashes are identical.

### Page URL {#roqad-page-url}

`partner_dom` is the URL of the current page. ROQAD stores it for later use. `partnerDom` selects
which parts of the URL are sent:

| `partnerDom`     | Sent                                                                                                 |
| ---------------- | ---------------------------------------------------------------------------------------------------- |
| `path` (default) | Origin and path, e.g. `https://www.example.com/news/article`. Query string and fragment are dropped. |
| `href`           | `window.location.href`, the full page URL incl. query string and fragment.                           |

Query strings may carry user data such as `token` or `user_id`, which ROQAD must not receive. Use
`href` only if your URLs never do. Any value other than `href` is treated as `path`, so a typo in
the config never sends the query string. With `path`, credentials in the URL
(`https://user:pass@…`) are never sent either.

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

In a [single page application](#roqad-spa), each sync sends the URL at the time of the
`requestAds()` call.

### Country {#roqad-country}

`ctry` is the ISO 3166-1 alpha-2 country code of the user, for example `DE` or `AT`. ROQAD derives
the country from the request IP address if the parameter is not sent.

The value is resolved per field: the configured `targeting.geo.country` wins, otherwise the country
detected from the browser timezone is used — a geo config that only sets `continent` still gets a
detected country.

```ts
const config = {
  targeting: {
    keyValues: {},
    // sends ctry=AT, regardless of the browser timezone
    geo: { country: 'AT' }
  }
};
```

The value is trimmed and uppercased before it is sent. Anything that is not a two-letter code — `Germany`, a
three-letter code like `DEU` — is omitted with a warning, so ROQAD falls back to the request IP
instead of receiving a value it cannot use. A timezone that maps to no country omits the parameter
as well.

### Empty parameters {#roqad-empty-parameters}

A parameter whose value is empty — `null`, `undefined`, an empty or whitespace-only string, or an
empty array — is omitted from the sync URL entirely. There is no `param=` left behind. This applies
to the fixed parameters, the mapped parameters and the consent parameters alike.

- A blank `defaultValue` omits the parameter instead of sending an empty one.
- Empty array elements are dropped before joining: `['news', '', 'sport']` is sent as `news,sport`.
- An array without a single non-empty element falls back to the `defaultValue`, or is omitted.
- Emptiness is tested on the trimmed value, but values that are sent go out **untrimmed** — moli
  does not rewrite publisher data.

### Configuration errors {#roqad-config-errors}

A blank `zdid` or `publisherName` is a configuration error. ROQAD cannot attribute such a sync, so
the module is **not activated**: it logs an error and fires no request. `"enabled": true` alone
therefore does not guarantee that the sync runs.

### Parameter mapping {#roqad-mapping}

Each entry in `mappingDefinitions` reads one key-value and sends it as one URL parameter.

| Field            | Description                                                                           |
| ---------------- | ------------------------------------------------------------------------------------- |
| `roqadValueType` | Discriminator for the mapping type. Currently only `string` exists.                   |
| `key`            | The key-value key to read.                                                            |
| `parameter`      | The name of the URL parameter sent to ROQAD.                                          |
| `defaultValue`   | _optional_ value used if the key-value is empty. Omitted if blank itself.             |

How a value is resolved:

- **Sources**: targeting key-values from the config (`targeting.keyValues`) and runtime key-values
  (`moli.setTargeting` / `setConfig({ targeting })`) are merged. **Runtime key-values win.**
- **Strings** are URL-encoded and sent as is.
- **Arrays** are sent as a comma-separated list. Every element is URL-encoded individually, the
  `,` separator is not encoded.
- **Empty values** — the key is not set, `null`, a blank string, an empty array or an array whose
  elements are all blank — fall back to `defaultValue`. Without a (non-blank) `defaultValue` the
  parameter is omitted entirely. See [Empty parameters](#roqad-empty-parameters).

With the config above and this page setup

```ts
window.moli.que.push(function (moli) {
  moli.setTargeting('tags', ['cars', 'e-bikes']);
  moli.requestAds();
});
```

and no `channel` key-value, the sync URL contains `category=none&interests=cars,e-bikes`.

### Consent

If GDPR applies, the sync only runs with vendor consent for ROQAD (`4`) **and** zeotap (`301`) and
consent for purpose 1 (store information on a device). If GDPR does not apply, the sync always
runs. This applies to both sync methods. See [Consent](https://highfivve.github.io/moli-ad-tag/docs/features/consent.md).

#### Consent parameters {#roqad-consent-parameters}

With `syncMethod: "pixel"` there is no `mapper.js` that reads the consent from the CMP, so moli
appends these parameters after the mapped parameters:

| Parameter      | Value                                                        |
| -------------- | ------------------------------------------------------------ |
| `cmp`          | always `1`                                                   |
| `gdpr`         | `1` if GDPR applies, `0` if it does not. Omitted if unknown. |
| `gdpr_consent` | The URL-encoded TCF consent string. Omitted if it is empty.  |
| `uc`           | always `1_2`                                                 |

The `mapper` sync method sends no consent parameters.

### Single page applications {#roqad-spa}

The sync runs in the configure phase, once per `requestAds()` cycle. Without SPA mode that is once
per page load; in a [single page application](https://highfivve.github.io/moli-ad-tag/docs/features/single-page-app.md) it is once per virtual page
view, with the key-values present at that time. Lazy loading and slot refreshes run the ad pipeline
again, but never trigger another sync.

Use `"syncMethod": "pixel"` for single page applications:

```json
{
  "modules": {
    "roqad": {
      "enabled": true,
      "zdid": "1234",
      "publisherName": "example-publisher",
      "syncMethod": "pixel",
      "mappingDefinitions": []
    }
  }
}
```

- **`pixel`**: before every sync, the previous iframe is removed. There is always at most one
  `#h5v-roqad-sync` iframe on the page. If your application already removed it, e.g. by
  replacing the body content, a new one is appended without error.
- **`mapper`**: every sync adds a new script tag, and `mapper.js` adds a `<div>` to the page. These
  elements are not cleaned up and accumulate over the lifetime of the single page application.

## Zeotap

The `zeotap` module loads zeotap's `mapper.js` for data collection and, if a hashed email is
configured, activates zeotap's ID+ (identity plus).

### Configuration

```json
{
  "modules": {
    "zeotap": {
      "enabled": true,
      "assetUrl": "//spl.zeotap.com/mapper.js?env=mWeb&eventType=pageview&zdid=1337",
      "mode": "default",
      "countryCode": "DEU",
      "hashedEmailAddress": "<sha256 hex>",
      "dataKeyValues": [
        { "keyValueKey": "channel", "parameterKey": "zcat" },
        { "keyValueKey": "tags", "parameterKey": "zcid" }
      ],
      "exclusionKeyValues": [{ "keyValueKey": "contentType", "disableOnValue": "MedicalTopic" }]
    }
  }
}
```

| Field                | Description                                                                                                    |
| -------------------- | -------------------------------------------------------------------------------------------------------------- |
| `assetUrl`           | The zeotap script URL, containing only the `env`, `eventType` and `zdid` parameters. Can be protocol relative. |
| `mode`               | `default` for server-side rendered pages (script loaded once), `spa` for single page applications.             |
| `countryCode`        | _optional_ Alpha-ISO3 country code, sent as `ctry`. If omitted, zeotap guesses the country from the IP.        |
| `hashedEmailAddress` | _optional_ SHA-256 hashed email address, sent as `z_e_sha2_l`. Enables ID+.                                    |
| `dataKeyValues`      | Key-values to send as URL parameters. See [below](#zeotap-mapping).                                            |
| `exclusionKeyValues` | Key-values that prevent the script from loading, e.g. on sensitive content.                                    |

### Parameter mapping {#zeotap-mapping}

The module appends these parameters to `assetUrl`, in this order:

| Parameter        | Value                                                                               |
| ---------------- | ----------------------------------------------------------------------------------- |
| `idp`            | `1` if `hashedEmailAddress` is set and this is the first script load, `0` otherwise |
| `<parameterKey>` | one parameter per `dataKeyValues` entry                                             |
| `ctry`           | `countryCode`, omitted if not set                                                   |
| `z_e_sha2_l`     | `hashedEmailAddress`, omitted if not set                                            |

Each `dataKeyValues` entry reads the key-value `keyValueKey` and sends it as `parameterKey`:

- **Source**: only the targeting key-values from the config (`targeting.keyValues`). Runtime
  key-values set via `moli.setTargeting` are **not** read.
- **Strings** are URL-encoded.
- **Arrays** are joined with `,` and the joined string is URL-encoded as a whole (so `,` is sent
  as `%2C`).
- **Missing values** — unset or empty — are sent as an empty parameter (`zcat=`). There is no
  default value and the parameter is never omitted.

The hashed email comes from the module config `hashedEmailAddress` only. The moli
`audience` (`setAudience` / `setConfig({ audience })`) is not used by this module.

### Exclusions

If any `exclusionKeyValues` entry matches, the script is not loaded at all. An entry matches if
the config key-value `keyValueKey` equals `disableOnValue`, or — for array values — contains it.
Like the data mapping, exclusions only look at `targeting.keyValues` from the config.

```json
{
  "exclusionKeyValues": [{ "keyValueKey": "contentType", "disableOnValue": "MedicalTopic" }]
}
```

### Consent

In `default` mode, if GDPR applies, the script is only loaded with vendor consent for zeotap
(`301`) and consent for purposes 1, 3, 4, 5, 6, 7, 9 and 10. If GDPR does not apply, the script is
always loaded. See [Consent](https://highfivve.github.io/moli-ad-tag/docs/features/consent.md).

### Single page applications

- `mode: "default"` — the script is loaded once in the init phase. Further loads are rejected.
- `mode: "spa"` — the script is loaded again on every `requestAds()` cycle (configure phase), with
  the key-values of that cycle. ID+ (`idp=1`) is only requested on the first load.

See [Single Page Applications](https://highfivve.github.io/moli-ad-tag/docs/features/single-page-app.md).

## Emetriq

The `emetriq` module sends data to emetriq. It supports two integrations, selected by `os`:

- **Web** (`os: "web"`): sets `window._enqAdpParam` and loads the emetriq script from
  `https://ups.xplosion.de/loader/<sid>/default.js`.
- **App** (`os: "android"` or `"ios"`): sends a tracking pixel to `https://aps.xplosion.de/data`.
  Use this when moli runs inside an app webview.

Both integrations can additionally send a [login event](#emetriq-login) with a hashed email.

### Configuration

Web:

```json
{
  "modules": {
    "emetriq": {
      "enabled": true,
      "os": "web",
      "syncDelay": "pbjs",
      "_enqAdpParam": {
        "sid": 12345,
        "c_site": "example"
      },
      "customMappingDefinition": [
        { "param": "c_channel", "key": "channel" },
        { "param": "c_tags", "key": "tags" }
      ],
      "login": { "partner": "example-partner" }
    }
  }
}
```

App:

```json
{
  "modules": {
    "emetriq": {
      "enabled": true,
      "os": "android",
      "sid": 12345,
      "appId": "de.example.app",
      "advertiserIdKey": "advertising_id",
      "keywordsKey": "keywords",
      "additionalIdentifier": { "id_sharedid": "abc" },
      "customKeywords": { "c_site": "example" },
      "customMappingDefinition": [{ "param": "c_channel", "key": "channel" }]
    }
  }
}
```

| Field                     | Integration | Description                                                                                     |
| ------------------------- | ----------- | ----------------------------------------------------------------------------------------------- |
| `os`                      | both        | `web`, `android` or `ios`                                                                       |
| `syncDelay`               | both        | _optional_ `pbjs` (wait for the first prebid `auctionEnd`) or a delay in ms. Default: no delay. |
| `customMappingDefinition` | both        | _optional_ key-value → custom parameter mappings. See [below](#emetriq-mapping).                |
| `login`                   | both        | _optional_ login event config. See [below](#emetriq-login).                                     |
| `_enqAdpParam`            | web         | Static parameters for `window._enqAdpParam`. `sid` is required and also used in the script URL. |
| `sid`                     | app         | emetriq account id                                                                              |
| `appId`                   | app         | App store id of the app                                                                         |
| `advertiserIdKey`         | app         | Key-value key holding the advertising id, sent as `device_id`                                   |
| `keywordsKey`             | app         | _optional_ key-value key whose value is sent as `keywords`                                      |
| `additionalIdentifier`    | app         | _optional_ static identifiers (`id_id5`, `id_sharedid`, …)                                      |
| `customKeywords`          | app         | _optional_ static custom parameters                                                             |

### Parameter mapping {#emetriq-mapping}

Each `customMappingDefinition` entry reads the key-value `key` and sends it as the custom parameter
`param`. Custom parameter names must start with `c_`.

- **Sources**: targeting key-values from the config and runtime key-values (`moli.setTargeting` /
  `setConfig({ targeting })`) are merged. **Runtime key-values win.**
- **Arrays** are joined into a single comma-separated string.
- **Missing values** — unset or an empty string — are omitted. There is no default value.

Where the mapped values end up depends on the integration.

**Web** — `window._enqAdpParam` is built from, in order of increasing precedence:

1. the static `_enqAdpParam` from the module config,
2. prebid user ids, if `syncDelay` is `pbjs` (see below),
3. the mapped custom parameters.

The custom parameters are computed once, when the script is loaded in the init phase.

**App** — the pixel URL contains:

| Parameter              | Value                                                                         |
| ---------------------- | ----------------------------------------------------------------------------- |
| `sid`, `os`, `app_id`  | from the module config                                                        |
| `device_id`            | key-value `advertiserIdKey` (first element for arrays), omitted if not set    |
| `keywords`             | key-value `keywordsKey`, arrays joined with `,`, omitted if not set           |
| `link`                 | always `window.location.href`                                                 |
| identifiers            | `additionalIdentifier` merged with prebid user ids (prebid ids win)           |
| custom parameters      | `customKeywords` merged with the mapped custom parameters (mapped values win) |
| `gdpr`, `gdpr_consent` | `gdpr=1&gdpr_consent=<tcString>` if GDPR applies, `gdpr=0` otherwise          |

`device_id` and `keywords` read the merged key-values, so an app webview can pass the advertising
id at runtime:

```ts
window.moli.que.push(function (moli) {
  moli.setTargeting('advertising_id', '38400000-8cf0-11bd-b23e-10b96e40000d');
  moli.setTargeting('keywords', ['cars', 'e-bikes']);
  moli.requestAds();
});
```

#### Prebid user ids

With `syncDelay: "pbjs"` the module waits for the first prebid `auctionEnd` event and adds these
user ids from `pbjs.getUserIds()`:

| prebid user id | emetriq identifier |
| -------------- | ------------------ |
| `amxId`        | `id_amxid`         |
| `idl_env`      | `id_liveramp`      |
| `IDP`          | `id_zeotap`        |
| `pubcid`       | `id_sharedid`      |
| `id5id.uid`    | `id_id5`           |

With a numeric `syncDelay` the module only waits that many milliseconds and adds no identifiers.

### Login events {#emetriq-login}

If `login` is configured, the module sends a login event pixel to
`https://xdn-ttp.de/lns/import-event-<partner>` at most once per day (tracked in `sessionStorage`
under `moli_emetriq`).

| Parameter              | Value                                                                                                                                    |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `guid`                 | `btoa(audience.hem.sha256)` if `audience.hem.sha256` is set, otherwise `login.guid` from the config. No event is sent if neither is set. |
| `gdpr`, `gdpr_consent` | `gdpr=1&gdpr_consent=<tcString>` if GDPR applies, `gdpr=0` otherwise                                                                     |
| `adid` / `idfa`        | app only: key-value `advertiserIdKey` from the config `targeting.keyValues` (`adid` on android, `idfa` on ios)                           |

```ts
window.moli.que.push(function (moli) {
  moli.setConfig({ audience: { hem: { sha256: '<sha256 hex>' } } });
  moli.requestAds();
});
```

### Consent

If GDPR applies, nothing is sent without vendor consent for emetriq (`213`); a warning is logged.
No purpose consents are checked by the module. In the `test` [environment](https://highfivve.github.io/moli-ad-tag/docs/features/environments.md)
emetriq is never loaded.

### Single page applications

- **Web**: the script is loaded once in the init phase.
- **App** and **login events**: run in the configure phase once per `requestAds()` cycle, so the
  app pixel is sent again on every SPA page view with that page's key-values. Login events are
  still limited to once per day.

See [Single Page Applications](https://highfivve.github.io/moli-ad-tag/docs/features/single-page-app.md).

## Related

- [Targeting](https://highfivve.github.io/moli-ad-tag/docs/features/targeting.md)
- [Labels](https://highfivve.github.io/moli-ad-tag/docs/features/labels.md)
- [Prebid](https://highfivve.github.io/moli-ad-tag/docs/features/prebid.md)
- [Consent (TCF2)](https://highfivve.github.io/moli-ad-tag/docs/features/consent.md)
- [setConfig() API Reference](https://highfivve.github.io/moli-ad-tag/docs/features/set-config.md)
- [Single Page Applications](https://highfivve.github.io/moli-ad-tag/docs/features/single-page-app.md)
- [Module Config Overrides](https://highfivve.github.io/moli-ad-tag/docs/features/module-config-overrides.md)
- Module reference: [roqad](https://highfivve.github.io/moli-ad-tag/docs/modules/roqad.md), [zeotap](https://highfivve.github.io/moli-ad-tag/docs/modules/zeotap.md),
  [emetriq](https://highfivve.github.io/moli-ad-tag/docs/modules/emetriq.md)
