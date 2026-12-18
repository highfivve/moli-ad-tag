# Interface: IID5ProviderParams

> > `readonly` **partner**: `number`

## Properties

### partner

This is the ID5 Partner Number obtained from registering with ID5.

#### Example

```ts
173
```

***

### pd?

> `readonly` `optional` **pd**: `string`

The pd field (short for Publisher Data) is an optional, base64 encoded string that contains any deterministic
user data the publisher has access to. The data will be used strictly to provide better linking of ID5 IDs
across domains for improved user identification. If the user has not provided ID5 with a legal basis to process
data, the information sent to ID5 will be ignored and neither used nor saved for future requests.
