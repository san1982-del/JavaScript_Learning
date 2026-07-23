

//var, let, const

//1: var: used on old JS --- never used in modern JS/tools/PW
//duplicate variables are allowed with var
//redeclaration is allowed thats why its not prefered.
var x=10;
var x=20;
//above in memory 2 variables are created which is wastage of memeory
console.log(x);
//**Re-assignment
var y =100;
y=200;
//above only one variable is created.
console.log(y);
//so its better of decalre once and than reassigning the value.

//**Hoisting: When try to access something before decalaring it.
//no error at runtime,  Undefined is printed at console
console.log(t);
var t =90;

//2:let:
//**Redeclaration is not allowed
let p=10;
console.log(p);

//when we dont assign any value to delared variable
let a;
console.log(a);//undefined

//**Reassigment is allowed with let
let total =1000;
total = 3000;
console.log(total);

//**Hoisting: it is allowed with let but with error at runtime
//ReferenceError: Cannot access 'h' before initialization
//console.log(h);
let h = 25;

//3. const:
//title, url, days, month, PI, logo
//when we know that the value is going to be fixed
//we always declare the consta variables in capital letters
const pi =3.14;
const LOGIN_TITLE="LoginPage";
//pi=4.3;
//Reassignment is not allowed. value is fixed and cannot be changed.
//TypeError:Assignment to constant variable.

//**duplicate not allowed
//const tr =1;
//const tr = 2;

//**const variable should always be Intialized.

//**Hoisting: it is allowed with let but with error at runtime

//**Scope of the variables : if-else, functions

