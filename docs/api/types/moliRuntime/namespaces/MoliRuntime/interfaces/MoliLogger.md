# Interface: MoliLogger

> The default logging implementation uses `window.console` as the output.
> Publishers may plugin their own logging implementation.

# Logger interface

## Usage

The ad tag needs to be in _publisher mode_

```
window.moli = window.moli || { que: [] };
window.moli.que.push(function(moliAdTag) {
  moliAdTag.setLogger(logger)
});
```

## Examples

```
const noopLogger = {
   debug: () => { return; },
   info: () => { return; },
   warn: () => { return; },
   error: () => { return; }
};

window.moli = window.moli || { que: [] };
window.moli.que.push(function(moliAdTag) {
  moliAdTag.setLogger(noopLogger)
});
```

```
const noopLogger = {
   debug: window.debug,
   info: window.info,
   warn: window.info,
   error: window.info
};

window.moli = window.moli || { que: [] };
window.moli.que.push(function(moliAdTag) {
  moliAdTag.setLogger(noopLogger)
});
```

## Methods

### debug()

> **debug**(`message`?, ...`optionalParams`?): `void`

Log a debug message

#### Parameters

• **message?**: `any`

• ...**optionalParams?**: `any`[]

effect depends on the implementation

#### Returns

`void`

***

### error()

> **error**(`message`?, ...`optionalParams`?): `void`

Log an error

#### Parameters

• **message?**: `any`

• ...**optionalParams?**: `any`[]

effect depends on the implementation

#### Returns

`void`

***

### info()

> **info**(`message`?, ...`optionalParams`?): `void`

Log a info message

#### Parameters

• **message?**: `any`

• ...**optionalParams?**: `any`[]

effect depends on the implementation

#### Returns

`void`

***

### warn()

> **warn**(`message`?, ...`optionalParams`?): `void`

Log a warning

#### Parameters

• **message?**: `any`

• ...**optionalParams?**: `any`[]

effect depends on the implementation

#### Returns

`void`
