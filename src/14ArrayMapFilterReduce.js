
//map: transform each and every element of the given Array and return a new Array with the transformed elements
//filter: filter the given Array based on the provided condition and return a new Array with the filtered elements
//reduce: reduce the given Array to a single value based on the provided reducer function

//1. map : transforms the data
//Calls a defined callback function on each element of an array, and 
//returns an array that contains the results.
//No Impact on the existing Array.

//@param callbackfn — A function that accepts up to three arguments. 
//The map method calls the callbackfn function one time for each element in the array.
//@param thisArg — An object to which the this keyword can refer in the callbackfn function. 
//If thisArg is omitted, undefined is used as the this value.

let number = [1, 2, 3, 4, 5];

//if we have only one parameter then we dont need to specify paranthesis for arrow function
let num = number.map(e=>e*2);
console.log(num);


//filter: matching the criteria and filter it out.
//return : a filtered array based on the condition specified.

let numbers = [10,20,30,40,50];

let grthan = numbers.filter(n => n>30);

console.log(grthan);//[ 40, 50 ]

let evens = numbers.filter(n => n%2 == 0);
console.log(evens);//[ 10, 20, 30, 40, 50 ]

let names = ['sandeep', 'om', 'jay', 'jack'];
let grthanname = names.filter(n=>n.length>3);
console.log(grthanname);//[ 'sandeep', 'jack' ]

let productdata = ['apple macbook', 'apple ish', 'samsung galaxy','canon', 'apple air' ];

let appleData = productdata.filter(n=>n.includes('apple'))
                                .filter(p=>p.endsWith('air'))
                                    .map(e=>e.replace("apple", "mac"));
console.log(appleData);//[ 'mac air' ]


//reduce: combine everything into ONE value.

let numData = [10,20,30,40,50];
let sum = numData.reduce((acc,n) =>acc+n, 0);
console.log(sum);//150

let empAddress = ["500", "rainbow apts", "Pune ", "India"];
let combined = empAddress.reduce((a, b) => a + b+" ", "");
console.log(combined);//500 rainbow apts Pune India

//chain all the methods:

//number array: even --. square them --> sum of all the numbers
let numbData = [1,2,3,4,5,6,7,8,9,10];
let result = numbData.filter(n => n % 2 === 0)//[2,4,6,8,10]
                     .map(p => p * p)//[4,16,36,64,100]
                     .reduce((a, b) => a + b, 0);//[220]

console.log("Final Sum is " +result);//Final Sum is 220