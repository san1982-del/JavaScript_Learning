//concat- when we have to merge two strings.

//when we use + operator between 2 strings as below;
let a = 10;
let b =20;
let x = "first";
let y ='second';
//console.log("first" + "second");//firstsecond

///flow always start from the left

console.log(a+b+x+y);//30firstsecond
console.log(x+y+a+b);//firstsecond1020
console.log(x+y+(a+b));//firstsecond30
console.log(a+b+x+y+a+b);//30firstsecond1020

console.log('the sum is : ' + a+b);//the sum is : 1020
console.log('the sum is : ' + (a+b));//the sum is : 30