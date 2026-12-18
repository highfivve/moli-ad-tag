# Interface: IIdentityLinkProviderParams

> > `readonly` **notUse3P**: `boolean`

## Properties

### notUse3P

Property for choosing if a cookieable RampID envelope (RTIS) should be set and stored until the user
authenticates which then will be replaced by an authenticated RampID envelope (ATS) (either true or false).

***

### pid

> `readonly` **pid**: `string`

This is the placementId, value needed for obtaining user's IdentityLink envelope.
