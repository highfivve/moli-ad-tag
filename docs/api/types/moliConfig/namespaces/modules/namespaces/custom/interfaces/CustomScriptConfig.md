# Interface: CustomScriptConfig

> > `readonly` `optional` **attributes**: `object`

## Properties

### attributes?

Additional attributes for the script tag.

#### Index Signature

 \[`attributeName`: `string`\]: `string`

***

### consent?

> `readonly` `optional` **consent**: `object`

Consent requirements for loading the script.

#### cmpApi

> **cmpApi**: `"tcf"`

validate GVL (general vendor id) via tcf2api interface

#### vendorId

> **vendorId**: `string`

A valid GVL vendor id.

##### See

 - https://vendorlist.consensu.org/v3/vendor-list.json
 - https://iabeurope.eu/vendor-list-tcf/

***

### labelAll?

> `readonly` `optional` **labelAll**: `string`[]

Loading conditions based on labels.

***

### labelAny?

> `readonly` `optional` **labelAny**: `string`[]

Loading conditions based on labels.

***

### src?

> `readonly` `optional` **src**: `string`

URL of an external script to be loaded, injected as `<script src>`.

Optional: omit `src` to inject a tag with no `src` attribute at all, driven entirely by [attributes](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/namespaces/custom/interfaces/CustomScriptConfig.md#attributes)
— e.g. a Consentmanager-blocked `type="text/plain"` `cmplazyload` tag whose real URL lives in
`data-cmp-src`, which the CMP unblocks once consent is granted. An empty `src` is deliberately avoided: it
resolves against the document URL and can trigger a spurious request for the page itself.
