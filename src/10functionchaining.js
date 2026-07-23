//function chaining

function login(){

    console.log("login");
    search();
};

function search(){

    console.log("search");
    addToCart();
};

function addToCart(){

    console.log("add to cart");
};

login();

//In such scenario where we have function calling other functions, in this case we have stack creation one over
// the other till last function is called. Memory deallocation starts on the basis of LIFO concept. last in First Out
//last function called would be dellocated first and than so on.

//if above we call login function in addtocart function as well than it will go in infinite calling and it will
//never deallocate memory. In this cenario stack overflow error occurs.
//rangeError: Maximum call stack size exceeded.

//recursion: whenever a function is calling itself. In this cases as well stackoverflow error will occur.

function billing(){
    console.log('bil');
    billing();
}

billing();