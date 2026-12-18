# Interface: OpenRtb2RegsExtDsa

> Extension for DSA transparency information

## See

https://github.com/InteractiveAdvertisingBureau/openrtb/blob/main/extensions/community_extensions/dsa_transparency.md

## Properties

### dsa?

> `optional` **dsa**: `object`

#### datatopub

> **datatopub**: `0` \| `1` \| `2`

Independent of pubrender, the publisher may need the transparency data for audit purposes.

0 = do not send transparency data
1 = optional to send transparency data
2 = send transparency data

#### dsarequired

> **dsarequired**: `0` \| `1` \| `2` \| `3`

Flag to indicate if DSA information should be made available. This will signal if the bid request belongs to
an Online Platform/VLOP, such that a buyer should respond with DSA Transparency information based on the
pubrender value.

0 = Not required
1 = Supported, bid responses with or without DSA object will be accepted
2 = Required, bid responses without DSA object will not be accepted
3 = Required, bid responses without DSA object will not be accepted, Publisher is an Online Platform

#### pubrender

> **pubrender**: `0` \| `1` \| `2`

Flag to indicate if the publisher will render the DSA Transparency info. This will signal if the publisher is
able to and intends to render an icon or other appropriate user-facing symbol and display the DSA
transparency info to the end user.

0 = Publisher can't render
1 = Publisher could render depending on adrender
2 = Publisher will render

#### transparency?

> `optional` **transparency**: [`OpenRtb2RegsExtDsaTransparency`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/firstpartydata/interfaces/OpenRtb2RegsExtDsaTransparency.md)[]

Array of objects of the entities that applied user parameters and the parameters they applied.
