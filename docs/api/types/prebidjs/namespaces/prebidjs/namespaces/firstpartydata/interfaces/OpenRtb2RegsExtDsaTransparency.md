# Interface: OpenRtb2RegsExtDsaTransparency

> Entity that applied user parameters and the parameters they applied.

## Properties

### domain

> **domain**: `string`

Domain of the entity that applied user parameters

***

### params

> **params**: (`1` \| `2` \| `3`)[]

Array for platform or sell-side use of any user parameters (using the list provided by DSA Transparency Taskforce).
Note: See definition and list of possible user parameters as listed here, applied consistently in both bid
     request and/or bid response.

#### See

https://github.com/InteractiveAdvertisingBureau/openrtb/blob/main/extensions/community_extensions/dsa_transparency.md#user_parameters
