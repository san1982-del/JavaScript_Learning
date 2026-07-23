

function add(a,b,...value){

    console.log(value.length);
    console.log(a+b+value[1]);
    

};

add(1,2,3,6);

//52

let ano = function (){

    console.log("hi")
}

ano();

let arro = (callback) => {
    
    callback();
   // console.log(num*10);
};
arro(ano);

let add = (a)=>{
    console.log(a.reduce((b,c)=>b+c,0));
}
let sub = (a,b)=>console.log(a-b);
let div = (a,b)=>console.log(a/b);
let mul = (a,b)=>console.log(a*b);


let caluclator = function(callback,...value){
    callback(value);
};

caluclator(add,10,20,30,40);

let arraynum = [1,2,3,4,5,];

arraynum.forEach(element => {
    console.log(element*2);
});

let a= arraynum.filter((ele)=>{
   return ele%2==0;
});

console.log(a);

let s= arraynum.reduce((w,n)=>w+n,0);
console.log(s);


function launchBrowser(browsername, callback){
    callback(browsername);
};

let driverbrowser = (browsername)=>{
    switch (browsername) {
        case 'chrome':
            console.log("launch chrome");
            break;
        case 'firefox':
            console.log("launch firefox");
            break;
        case 'edge':
            console.log("launch edge");
            break;
    
        default:
            console.log("invalid browser");
            break;
    }
};

launchBrowser('edgssse',driverbrowser);

function fectUser(){

    return new Promise((resolve, reject)=>{

        setTimeout(()=>{
            resolve('hi')
        },3000)

    }
)};

fectUser().then(result=>console.log(result));


let p1 = new Promise((resolve,reject)=>resolve('hi1'));
let p2 = new Promise((resolve,reject)=>reject('hi2'));
let p3 = new Promise((resolve,reject)=>resolve('hi3'));

Promise.all([p1,p2,p3]).then((result)=>console.log(result))
                        .catch((error)=>console.log(error));