# Interface: IEncryptedSignalSourcesConfig

> Google now supports Encrypted Signals for Publishers(ESP), a program that allows publishers can explicitly
> share encrypted signals on bid requests with third-party bidders. User ID modules now support code which will
> register the signal sources and encrypted signal are created and is sent to GAM request in a3p parameter.
> ‘encryptedSignal’ configuration under userSync Module will help to configure signal sources.

## See

 - https://docs.prebid.org/dev-docs/modules/userId.html#esp-configurations
 - https://support.google.com/admanager/answer/10488752?hl=en

## Properties

### registerDelay?

> `readonly` `optional` **registerDelay**: `number`

The amount of time (in seconds) after which registering of signals will happen.
Default value 0 is considered if ‘registerDelay’ is not provided.

***

### sources

> `readonly` **sources**: [`IEncryptedSignalSource`](https://highfivve.github.io/moli-ad-tag/docs/api/types/prebidjs/namespaces/prebidjs/namespaces/userSync/interfaces/IEncryptedSignalSource.md)[]

An array of Object consist of sources list and encryption flag
