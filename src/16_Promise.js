
//Promise:

let p1 = new Promise((resolve, reject) => {
let success = false;
if(success){
    resolve("problem is solved");
}else
{
    reject("error happened");
}

});

p1.then((result)=> {
    console.log(result);
    })
    .catch((error)=> {
    console.log(error);
    });


let pro = new Promise((resolve, reject) => {
resolve(5);

});

pro.then(result=>result*2)
    .then(n=>console.log(n));



//Example:: With async operation: proper timeout

let pro1 = new Promise((resolve,reject)=>{
let a=5;
let b=50;
    function printa(){
        return a;
    }
    function printb(){
         return b;
    }
    setTimeout(()=>{
        resolve(printb());
    },3000)

});

pro1.then(print=>console.log(print))
    .catch(error=>console.log(error));

console.log("===================");

/**
 * 
 * @returns promise
 */
function fetchUser(){
   return new Promise((resolve, reject)=>{
        setTimeout(()=>{
            let user = {
                name:"sandy",
                age:30
            };
            resolve(user);
        },3000);
    });
};
//promise is returned that's why we can use .then
fetchUser().then((result)=>{
    let userage = result.age
    console.log(userage)});

//promise chaining:

function startMachine(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            console.log("start the machine");
            resolve()
        },5000);

    })
};

function brewBeans(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            console.log("Brew the beans");
            resolve()
        },3000);

    })
};

function pourWater(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
          console.log("pour the water");
            resolve()
        },2000);

    })
};

function serveCoffe(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            console.log("Serve the coffee");
            resolve()
        },2000);

    })
};

let chain1 = startMachine();
chain1.then(()=>brewBeans())
      .then(()=>pourWater())
      .then((val)=>serveCoffe())
      .then(()=>console.log("enjoy"));

    //or

startMachine()
.then(()=>brewBeans())
.then(()=>pourWater())
.then((val)=>serveCoffe())
.then(()=>console.log("enjoy"));
