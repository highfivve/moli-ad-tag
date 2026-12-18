# Interface: EventTrigger

> Triggers when a certain event is fired via `dispatchEvent` on window, document, or any other
> element.

## Properties

### event

> `readonly` **event**: `string`

the event name

***

### name

> `readonly` **name**: `"event"`

***

### source

> `readonly` **source**: `string` \| `Document` \| `Window`

the source that fires the event.
- window
- document
- or a query selector for a DOM Node
