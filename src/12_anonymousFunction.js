
//A Function with no name in anonymous.


//below function has no name
//we can not write this function without function expression name.
//it has function expression name as world
//we can call it through function expression name
//Hoisting in NOT allowed for anonymous function
let world = function (){

    console.log("hello world");
    return 100;

};
console.log(world);
//console.log(world());
let m = world();
console.log(m);