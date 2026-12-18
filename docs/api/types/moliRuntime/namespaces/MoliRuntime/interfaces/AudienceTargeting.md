# Interface: AudienceTargeting

> > `optional` **hem**: `object`

## Properties

### hem?

## Hashed Email (HEM)

Let publishers provide hashed email addresses of logged-in users to audience targeting.

#### md5?

> `readonly` `optional` **md5**: `string`

hashed email address (sha-256) of the logged-in user, provided by the publisher

#### sha1?

> `readonly` `optional` **sha1**: `string`

hashed email address (sha-1) of the logged-in user, provided by the publisher

#### sha256?

> `readonly` `optional` **sha256**: `string`

hashed email address (sha-256) of the logged-in user, provided by the publisher

#### sha256BasicNormalized?

> `readonly` `optional` **sha256BasicNormalized**: `string`

SHA-256 hash of the basic-normalised email address of the logged-in user, provided by the
publisher.

Basic normalisation only trims and lower-cases the email address. Unlike `sha256`, no
Gmail-specific rules (removing `.` and `+suffix` before the `@`) are applied.

Required by partners that hash without Gmail rules, e.g. ROQAD.

##### Example

```js
// ' John.Doe+news@Gmail.com ' -> 'john.doe+news@gmail.com' -> sha256
moli.setConfig({ audience: { hem: { sha256BasicNormalized: '<sha256 hex>' } } });
```

#### sha256ofMD5?

> `readonly` `optional` **sha256ofMD5**: `string`

hased email address(sha-256 of m5) of the logged-in user, provided by NMMS

***

### userId?

> `optional` **userId**: `string`

## User ID

Let publishers provide their own user IDs for audience targeting.
