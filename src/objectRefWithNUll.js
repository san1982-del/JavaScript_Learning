let obj = {
    name:"sandeep",
    age:30,
    gender: 'M',
    location: "bali"
}

obj = null;

console.log(obj?.name); //TypeError: Cannot read properties of null (reading 'name')

console.log(obj?.age);//with the help of question mark we will not get the error and execution will contine.
//without question mark we get the error as mentioned above and 
// execution stops leaving the rest of the code not executed.
//it will work for null and undefined both.

