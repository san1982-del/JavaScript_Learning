
//IIFE : Immediate Invoke Function Expression

//It would be invoked automatically by itself. Just like main method in Java.
//this function has no name.
//functions without names are Anonymous Functions in JS.
//we can not assign function expression to these functions.
//we can pass parameters in it.
//we can have multiple IIFE.

(function(){

    console.log("hello world");

    //read testdata from csv/excel
    //Db connecction code
    //start the server

})();

(function(browserName){

    console.log(browserName);

})("chrome");