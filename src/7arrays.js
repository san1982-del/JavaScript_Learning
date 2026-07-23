//collection of different or similar data in JS
//Array : []
//Arrays are dynamic in nature in javaScript.
//We can increase the size and add values at any position.
//vacant index postions will be undefined.
//type of array is Object

let num = [10,20,30,40]; //values are stored on the basis of indexing.

//num.length - size of the array
//num.length - 1 : Highest index of the array

//add something to array. Arrays are dynamic in  nature.
num[4] = 50 // it will add another index 4 with value as 50

///replacing the whole array declared as const is not allowed. it can be done to let array.
//for const array we can repllace the value one by one.

//other way of creating array
let nm = Array.of(1,2,3);
console.log(nm);
//we can create an array from a string. this method stores all the characters in array
let pro = Array.from('playwright')
console.log(pro);