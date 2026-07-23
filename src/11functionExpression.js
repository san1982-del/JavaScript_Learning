//you can give other name to a function

//function expression: we use it when function actual name is really big but menaingful. insuch case to avoid using big names 
//this concept is helpful.

let cart = function addToCart(){

    console.log("Add To cart");
    return 100;
}

//function expression name: cart
//actual functiona name: addToCart

//when we have expression name actual function name will not work for function calling.
//only use function expression name.

//addToCart();//error

let n1 = cart();//100 return will not be saved to function expression, cart in above case.
console.log(n1);