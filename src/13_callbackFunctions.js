
//callback function : which will be passed as an argument to another function.

//call by function : callback

let sayHi = function(){

    console.log("Hii")

};

let sayHello = function(callback){
    callback();
};

sayHello(sayHi);///callback=sayHi

//it is sort of encapsulation as below code is not exposed to end user.
let add = (a,b) => a+b;
let sub = (a,b) => a-b;
let mul = (a,b) => a*b;

//core function : end user function
function calculator(a,b,callback){
   return callback(a,b);
};

let res = calculator(10,20,add);
console.log(res);
res = calculator(10,20,sub);
console.log(res);
res = calculator(10,20,mul);
console.log(res);

console.log("=====================");
/**
 * 
 * @param {string} browserName 
 */
function initDriver(browserName){
    console.log('browsername: ', browserName);

    switch (browserName.trim().toLowerCase()) {
        case "chrome":
            console.log("launch chrome");
            return true;
    case "firefox":
            console.log("launch firefox");
            return true;
    case "edge":
            console.log("launch edge");
            return true;
        default:
            console.log("invalid browser");
            return false;
    }
};

function launchURL(browserName, url, callback){
console.log("starting the test execution");

   if(callback(browserName)){
        console.log("launch the url: " + url)
   }
};

launchURL("ie", "https://gppgle.com", initDriver);

console.log("=====================");

/**
 * 
 * @param {string} browsername 
 * @returns 
 */
let initDriver1 = (browsername) => {

    console.log("Intialize the browser driver");

    switch (browsername.trim().toLowerCase()) {
        case "chrome":
             console.log("Launch the Chrome Browser");
             return true;
        case "firefix":
            console.log("Launch the firefox Browser");
            return true;
        case "edge":
            console.log("Launch the edge Browser");
            return true;
        default:
            console.log("pass a valid browser");
            return false;
        
    }

};
 

function launchURL1(browsername, url1, callback1){
    console.log("Start the execution");

    if(callback1(browsername)){

        console.log(" launch the url "+ url1);
    }

};

launchURL1("ie", "http://google.com", initDriver1 );


//let add1 = (c,d)=>c+d;
function sum(c,d,callback){
    return callback(c,d);
};

let e = sum(10,20,(c,d)=>c+d);
console.log(e);