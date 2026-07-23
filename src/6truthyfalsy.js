
// 8 different types of false values

//false, 0, -0, 0n, "", null, undefined, NaN

//true, Any non zero number, "hello", "0", "false", [], {}, function(){}, new Date(), -Infinity, Infinity


//ternary operators

//? :

let num =10;

let bill = num>=20 ? 100:200

console.log(bill);

let age = 28;

let elibility = age>18 ? "eligible for voting" : "Not eligible for voting";

console.log(elibility);//eligible for voting