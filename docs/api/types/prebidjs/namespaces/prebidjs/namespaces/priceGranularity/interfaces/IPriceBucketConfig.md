# Interface: IPriceBucketConfig

> > `readonly` **increment**: `number`

## Example

```javascript
const customConfigObject = {
"buckets" : [{
    "precision": 2,  //default is 2 if omitted - means 2.1234 rounded to 2 decimal places = 2.12
    "max" : 5,
    "increment" : 0.01  // from $0 to $5, 1-cent increments
 },
 {
   "max" : 8,
   "increment" : 0.05  // from $5 to $8, round down to the previous 5-cent increment
 },
 {
   "max" : 40,
   "increment" : 0.5   // from $8 to $40, round down to the previous 50-cent increment
 }]
};
```

## Properties

### increment

Increment steps in publisher currency

***

### max

> `readonly` **max**: `number`

Upper limit for this price bucket

***

### precision?

> `readonly` `optional` **precision**: `number`

default is 2 if omitted - means 2.1234 rounded to 2 decimal places = 2.12
