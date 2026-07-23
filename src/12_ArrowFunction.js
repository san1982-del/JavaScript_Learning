
//Arrow Function: =>
// It is also anonymous function. It has no name.
//used heavily in callback function
//no function keyword

// No param arrow function:

let print = ()=> console.log("helloe world");//no curly braces for single statement
print();

//2. One parameter arrow function
//if we have only one parameter we can remove the brackets as well.
/**
 * 
 * @param {string} name 
 * @returns 
 */
let printname = (name)=>console.log(name);
printname("sandeep");

//below is the example of no parantheses function. For one parameter we can remove the paranthesis.
let printTotal = total => console.log(total +100);
printTotal(100);

//for multiple lines put curly braces

let sum = (a)=> a+4;
let r1= sum(5);
console.log(r1);


//When you don’t use {}, the arrow function automatically returns the expression.
//When you add {}, the arrow function becomes a block body, 
//and JavaScript does NOT automatically return anything.
/**
 * 
 * @param {string} name 
 */
let doLowerCase = (name)=> name.toLocaleLowerCase();

let r2 = doLowerCase("SANDEEP");
console.log(r2);

//two parameters

/**
 * its a string array
 * @param  {...string} details 
 */
let printDetails = (...details)=>{
    console.log(details);
    console.log(details.length);
}

printDetails('dd','ff','jj');
