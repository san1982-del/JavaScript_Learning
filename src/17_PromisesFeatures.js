//we can use resole and reject independently with promiss as below as well.
let p1 = Promise.resolve('task 1 done');
let p2 = Promise.reject('500 error');
p1.then((result)=>console.log(result));
p2.catch((result)=>console.log(result));

console.log("===============")

//Promise.all()
//run multiple promises in parallel mode and wait until all of them succeed.

let pro1 = new Promise ((resolve, reject)=>{
    resolve('pro 1 completed');
});

let pro2 = new Promise ((resolve, reject)=>{
    resolve('pro 2 completed');
});

let pro3 = new Promise ((resolve, reject)=>{
    resolve('pro 3 completed');
});

Promise.all([pro1,pro2,pro3])
        .then((result)=>console.log(result));

console.log("========================")

//With Wait: In this cenario first the promise with minimum wait will get executed first.
//so logically all promise will get executed in max SetTimeout
//below all promise will get completed in 3 seconds
let promise1= new Promise((resolve,reject)=>{

    setTimeout(()=>{
        resolve("promise 1 task done");
    },3000);
});

let promise2= new Promise((resolve,reject)=>{

    setTimeout(()=>{
        resolve("promise 2 task done");
    },2000);
});

let promise3= new Promise((resolve,reject)=>{

    setTimeout(()=>{
        resolve("promise 3 task done");
    },1000);
});

Promise.all([promise1,promise2,promise3])
    .then((result)=>{
    console.log(result);
});

console.log("========================")

//With Wait: One of them is rejected.
//the moment any promise is rejected, it will be done.remaining promises will not be executed.
//all are executed in parallel, once one promise rejection is triggered, thna only reject is returned.
let promise11= new Promise((resolve,reject)=>{

    setTimeout(()=>{
        reject("promise 11 task done");
    },8000);
});

let promise21 = new Promise((resolve,reject)=>{

    setTimeout(()=>{
        reject("promise 21 task gave error....");
    },2000);
});

let promise31 = new Promise((resolve,reject)=>{

    setTimeout(()=>{
        reject("promise 31 task done");
    },1000);
});

Promise.all([promise11,promise21,promise31])
    .then((result)=>console.log(result))
    .catch((error)=>console.log(error));

//race()
//returns the first promise that finishes.
//it does not takes into account resolve or reject, whosoever wins the race is returned.
let promise12= new Promise((resolve,reject)=>{

    setTimeout(()=>{
        resolve("promise 12 task done");
    },1000);
});

let promise22 = new Promise((resolve,reject)=>{

    setTimeout(()=>{
        reject("promise 22 task gave error....");
    },4000);
});

let promise32 = new Promise((resolve,reject)=>{

    setTimeout(()=>{
        resolve("promise 32 task done");
    },5000);
});

Promise.race([promise12,promise22,promise32])
.then((result)=>console.log(result))
.catch((error)=>console.log(error));

//allsettled()
//waits for all the promises to finish, whether they succeed or failed.
//returns all of them

//any()
//return the first successfull/resolved promise
//if all promises failed, than it returns aggregator error

//all()
//if all resolve than all will be retuned
//incase one is rejected , than only rejected will be returned

//race()
//first completed will be returned irespective of success or fail/