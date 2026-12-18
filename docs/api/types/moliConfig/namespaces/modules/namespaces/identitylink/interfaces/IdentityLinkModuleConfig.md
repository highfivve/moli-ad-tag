# Interface: IdentityLinkModuleConfig

> - [`IModuleConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/interfaces/IModuleConfig.md)

## Extends

## Properties

### enabled

> `readonly` **enabled**: `boolean`

If set to true the module will be enabled.

#### Inherited from

[`IModuleConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/interfaces/IModuleConfig.md).[`enabled`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/interfaces/IModuleConfig.md#enabled)

***

### hashedEmailAddresses

> `readonly` **hashedEmailAddresses**: `string`[]

sha1, sha256, and md5 hashes of the user's email address.

From the docs

> While the ATS script only needs one hash to create the envelope, we highly recommend providing the ATS Library with
> all three email hash types to get the best match rate. If you are only able to provide one hash, use SHA256 for
> EU/EAA and SHA1 for U.S.

Ordering seems important.

- "EMAIL_HASH_SHA1",
- "EMAIL_HASH_SHA256",
- "EMAIL_HASH_MD5"

***

### labelCondition?

> `readonly` `optional` **labelCondition**: `LabelCondition`

Optional configuration to activate the module only if the specific label conditions are met.

#### Inherited from

[`IModuleConfig`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/interfaces/IModuleConfig.md).[`labelCondition`](https://highfivve.github.io/moli-ad-tag/docs/api/types/moliConfig/namespaces/modules/interfaces/IModuleConfig.md#labelcondition)

***

### launchPadId

> `readonly` **launchPadId**: `string`

The launchPadID references a bunch of services from LiveRamp that are
loaded dynamically.

It is used to load the script from the LiveRamp CDN at https://launchpad-wrapper.privacymanager.io

#### Example

```ts
`f865e2a1-5e8f-4011-ae31-079cbb0b1d8e`
```

#### See

 - https://launch.liveramp.com/launchpad/[launchPadId]
 - https://launchpad-wrapper.privacymanager.io/[launchPadId]/launchpad-liveramp.js
