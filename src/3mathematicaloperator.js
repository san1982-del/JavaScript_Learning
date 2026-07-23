//subtraction;
console.log(1-"1");//1-1=0
//whenever we use tany mathematical operator apart from +, 
// JS will use it as it it by converting the string to number. 
// if the string has digit in it than normal mathematical operation will occur

console.log(1 -"hello"); //NaN(Not a Number)
console.log("5"- 2);//3
console.log("5"- "2");//3

//Multiplication
console.log(1 * "hello"); //NaN(Not a Number)
console.log("5" * 2);//10
console.log("5" * "2");//10

//Division
console.log(1 / "hello"); //NaN(Not a Number)
console.log("5" / 2);//2.5
console.log("5" / "2");//2.5
console.log(1 + "5" - 2);//13
console.log(10 + "10" / "2");//15(bodmas applied)

console.log(10 + "10" + 10);//101010
console.log(10 - "10" - 10);//-10

//unary plus: +
//using + in front of string which should be a pure numeric string will make it work as normal number for addition
console.log(+"24" + 5)//29
let billAmount = "100";
console.log(+billAmount +5);//105
////unary negation: -
console.log(-"24" + 5)//-19
console.log(-billAmount +5);//-95

//We can also use a parseInt method to convert numeric string to a number as below
console.log(Number.parseInt(billAmount)+5);//105


console.log(-1 + "1" * 1);//