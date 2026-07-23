
//through Arow, Anonymous function
let test = (...numb)=>{

    let newnumb = [];
    for(d of numb){

        newnumb.push(d);

    }
    console.log(newnumb);

}

let sub = (a,b)=>a-b;

//test(10,20,30,40,50);

//rest parameter
function sum(callback, ...num){
   callback(num[2],num[1]);
    let numm = [];
    //numm=num;
    for(let e of num){
        numm.push(e)
    }
    
    console.log(numm);
}
sum(test,1,2,3,4,5,6); ///example of callback function, we are calling the function by passing the function expression name

console.log("+++==============================");

function initDriver(browserName){

    console.log("broswer to  launched is selected here");

    switch (browserName) {
        case "chrome":
            console.log("launch chrome driver");    
            return true;
        case "firefox":
        console.log("launch firefox driver");    
        return true;
        case "edge":
            console.log("launch edge driver");    
            return true;
        default:
            console.log("Please pass the correct browser");
            return false;
    }

}


function launchUrl(browserName, url, callback){
console.log("execution starts here");
let result = callback(browserName);
if (result){
console.log("enter the url:" + url);
console.log("browser is launched with the url");
}else{
    console.log("Execution stopped due to incorrect browser ");
}


}

launchUrl("chrome", "https://google.com", initDriver);

console.log("=========================")

function myCalc(a,b,callback){

return callback(a,b);

}

let r= myCalc(10,20, (a,b)=>a*b);
console.log(r);


console.log("==========================")

let num = [1,2,3,4,5];

num.forEach(e => console.log(e));