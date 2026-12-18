# Interface: MoliConfig

> Contains the configuration for the ad tag that is served from a backend.

## Moli Configuration

## Properties

### a9?

> `readonly` `optional` **a9**: [`A9Config`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/headerbidding/interfaces/A9Config.md)

Amazon A9 headerbidding configuration

***

### adServer?

> `readonly` `optional` **adServer**: [`AdServer`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/type-aliases/AdServer.md)

default is `gam`

***

### bridge?

> `readonly` `optional` **bridge**: [`BridgeConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/bridge/interfaces/BridgeConfig.md)

#### Bridge Configuration

The ad tag supports a postMessage protocol to communicate with other javascript inside an iframe.

The most common use case, is to trigger ads from within a creative that is served in an iframe, e.g. for backfill
implementations or "post-bid".

If enabled and configured a listener will be attached to the current `window` object that listens for messages.

***

### buckets?

> `readonly` `optional` **buckets**: [`GlobalBucketConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/bucket/interfaces/GlobalBucketConfig.md)

Configure bucketing behaviour

***

### configVersion?

> `readonly` `optional` **configVersion**: [`MoliConfigVersion`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/type-aliases/MoliConfigVersion.md)

***

### consent?

> `readonly` `optional` **consent**: [`ConsentConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/consent/interfaces/ConsentConfig.md)

***

### domain?

> `readonly` `optional` **domain**: `string`

Set the domain on which this ad tag runs. This should be the "top private domain", which is the `subdomain` + `public prefix`.
The notion "top private domain" comes from the Google Guava library.

In general, it's recommended to set the domain in the ad tag configuration. As a fallback, the ad tag tries to
extract the top private domain, but with a very limited implementation. This also fails if the ad tag is called
on other domains such as google.transl or in iframe integrations.

#### Ad Unit Path Variables

The `domain` will be used in the `adUnitPathVariables`. A domain set via `setAdUnitPathVariables` takes precedences over
the ad tag config. If neither `domain` is set in the config, nor provided via `setAdUnitPathVariables`, we make a best
effort guess via `window.location.hostname`.

#### Label

If set, the `domain` will also be added as a label.

#### Why ?

The `domain` is part of the ad unit path and used for targeting certain bidders that work on a per-domain basis.

#### Examples

- `example.com` - the most common domain
- `example.co.uk` - some country TLDs span the last two segments
- `myblog.github.io` - github.io is a public suffix and subdomains are separate domains
- `my-sub-domain.my-domain.com` - my domain is not in the publc_suffix_list.dat , but I still use subdomains for different sites

#### See

 - https://www.npmjs.com/package/parse-domain npm package for root domain parsing
 - https://publicsuffix.org/list/public_suffix_list.dat a list of all public suffixes
 - https://github.com/google/guava/wiki/InternetDomainNameExplained detailed explanation for TLD, public suffix and registry suffix

***

### globalAuctionContext?

> `readonly` `optional` **globalAuctionContext**: [`GlobalAuctionContextConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/auction/interfaces/GlobalAuctionContextConfig.md)

Configure optimization through the global auction context

***

### gpt?

> `readonly` `optional` **gpt**: `object`

Google Publisher Tag configuration

#### pageSettingsConfig?

> `optional` **pageSettingsConfig**: `GptPageSettingsConfig`

GPT page settings configuration.

***

### labelSizeConfig?

> `optional` **labelSizeConfig**: [`LabelSizeConfigEntry`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/sizeConfigs/interfaces/LabelSizeConfigEntry.md)[]

Label configuration to support "responsive" ads.
This is an alternative solution to custom () => DfpSlotSize[] functions and is taken
from prebid.js.

https://prebid.org/dev-docs/publisher-api-reference.html#setConfig-Configure-Responsive-Ads

***

### modules?

> `readonly` `optional` **modules**: [`ModulesConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/interfaces/ModulesConfig.md)

#### Module configuration

Optional module configuration. Every module must be enabled individually and has its own configuration.
A module may the access its configuration via the `moli` configuration. This is very similar to how prebid handles
module configuration.

***

### prebid?

> `readonly` `optional` **prebid**: [`PrebidConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/headerbidding/interfaces/PrebidConfig.md)

optional prebid configuration

***

### requestAds?

> `readonly` `optional` **requestAds**: `boolean`

If set to true, ads will immediately requested after the ad tag is loaded.
This is usually called `instant` mode.

Set this to `false` if the publisher calls `moli.requestAds()` on their and, because they need to

1. configure additional parameters via the `set*` and `add*` API on the `moli` global
2. want to defer ad loading to a certain point

We call this the `publisherMode`

#### Default

`false` (publisherMode)

***

### schain

> `readonly` **schain**: [`SupplyChainConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/schain/interfaces/SupplyChainConfig.md)

supply chain object

***

### slots

> `readonly` **slots**: [`AdSlot`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/interfaces/AdSlot.md)[]

all possible ad slots

***

### spa?

> `readonly` `optional` **spa**: [`SinglePageAppConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/spa/interfaces/SinglePageAppConfig.md)

Optional configuration for single page

***

### targeting?

> `optional` **targeting**: [`Targeting`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/googleAdManager/interfaces/Targeting.md)

optional key-value targeting for DFP

***

### version?

> `readonly` `optional` **version**: `string`

The version of the ad tag. This is used to identify the version of the ad tag
that is served to the client. This is useful for debugging purposes.
