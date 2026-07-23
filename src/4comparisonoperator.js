//== : Loose equality : compares the value only
//=== : Strict equality : compares value and type

console.log(10 == 10);//true
console.log(10 == "10");//true
console.log(10 === "10");//false

// true = 1
//false = 0

console.log(true == 1);//true
console.log(1 == true);//true

console.log(true === 1);//false

//javascript is case sensistive
console.log("sandeep" == "Sandeep");//false

console.log("sandeep" === "Sandeep");//false