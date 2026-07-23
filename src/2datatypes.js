//datatypes: type of data:
//number, boolean, string

//1. primitive data types: simple|stack memory|not part of object/reference|fixed memory|No concept of garbage collector
//2. non primitive data types: Object references/Class/Arrays/Functions/Interfaces| Dynamoc Array|Heap memory

//**primitive data types:

//1. number:
//range: -9007199254740991 to 9007199254740991 // 2 to the power 53
console.log(Number.MIN_SAFE_INTEGER);
console.log(Number.MAX_SAFE_INTEGER);

let i =10;
console.log(i);
console.log(typeof(i));//number

const j =10.33;
console.log(i);
console.log(typeof(j));//number

//1 byte = 8 bits
//size: number will take 8 bytes = 64 bits

//2. string:'' or "", no concept of char
let firstName = "testing";
let gender = 'm'
console.log(i);
console.log(typeof firstName);//string
console.log(typeof gender);//string


//size: string will take 2 bytes per character
let lastName = "testing";// 7*2 = 14 bytes

//3. boolean:true/false
let flag = true; //no single quotes or double quotes
console.log(typeof flag);//boolean

//size: will take 1 byte = 8 bits
//memory allocation happens at the run time

//bigint: used for long value/large values. we put a n in the end of number

let amt = 9007199254740991n;
console.log(typeof amt);//bigint
let z =2;
//console.log(amt+z);//Cannot mix BigInt and other types, use explicit conversions
//bigint will only be used with bigint. number and bigint canot be used to together.

let pop = BigInt(100);
console.log(pop);//100n

//5. null: nothing/no value
//size: it might take between 0 to 8 bytes. depends on the engine.
let myname = null;
console.log(typeof myname); //object -- this is JS bug
console.log(myname); //null

//6.undefined
let v;
console.log(v);//undefined
console.log(typeof v);//undefined
//size: it might take between 0 to 8 bytes. depends on the engine.

