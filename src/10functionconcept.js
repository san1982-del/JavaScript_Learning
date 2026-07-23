//1. Simple function: no input no return
//functions can be hoisted
//type of a function is function
//functions are stored in Heap Memory
//when we call the function, we need some memory. That memory will be used inside the Stack.
//as more and more functions are called, stack keeps on building in Stack memory. SO for execution stacks are created in stack
//memory.once the execcution is done, deallocation starts and it frees the memory.

//function overloading is not allowed in JS. Overloading is the compile time mechanism.JS is runtime.
//duplicate functions can be written but only the latest function will be called.

function test(){// no input
console.log('test function')
//no output: no return keyword
}

test();

// we dont specify the type parameters of functions 
/**
 * 
 * @param {number} a 
 * @param {number} b 
 * @returns 
 */
function add(a,b){//while designing function we specify parameters

    let c = a+b;
    return c;
}

let res = add(10,20);//while calling the function we pass values/arguments
console.log(res);

//call by value - calling the function by passing the values is called call by value
//the moment return is encouneterd, it will exit the function.
//we can only return single entity from the function

function marksStudent(sname){
    let range = 100;
    let en




}