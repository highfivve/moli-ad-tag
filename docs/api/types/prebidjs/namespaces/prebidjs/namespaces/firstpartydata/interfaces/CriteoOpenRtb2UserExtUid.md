# Interface: CriteoOpenRtb2UserExtUid

> > `readonly` **atype**: `3`

## Properties

### atype

always 3

***

### ext

> `readonly` **ext**: `object`

#### stype

> `readonly` **stype**: `"cleartextemail"` \| `"hemsha256"` \| `"hemmd5"` \| `"hemsha256md5"`

hashing algorithm for the id (email)

***

### id

> `readonly` **id**: `string`

hashed email value.

## Example

Original Email: [john.doe@gmail.com]

- `SHA256`: 375320dd9ae7ed408002f3768e16cb5f28c861062fd50dff9a3bff62e9dce4ef
- `MD5`: e13743a7f1db7f4246badd6fd6ff54ff
- `SHA256 of MD5`: 000e3171a5110c35c69d060112bd0ba55d9631c7c2ec93f1840e4570095b263a
