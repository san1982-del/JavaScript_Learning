// async function : async keyword as prefix
//it always returns a promise (99% it returns promise)
//inside the async function body: we have to write multiple await(aynchromous/promises) steps


//await

//any method or step which is returning a promise we have to write await.
//if there is any await step than we have to write async prefix for that function.
//use await where we are calling the async function.
//dont use await where we are creating Promise.

async function startMachine(timeout){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            console.log("start the machine");
            resolve()
        },timeout);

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


//below we have asynchronous functions executing them in a sequential manner using await.
async function makecoffee(){
    await startMachine(5000);
    await brewBeans();
    await pourWater();
};

makecoffee();

function waitForWebElement(locator, timeout1){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            let eleFound = false;
            if(eleFound){
                let webelement = `drivr.findelement ${locator}`;
                resolve(webelement);
            }else{
                reject(null);
            }

        },timeout1)
    })
}    
function click(element1){
    console.log("click on the element " + element1);
};

waitForWebElement("#loginBtn",8000)
    .then(element1=>click(element1))
    .catch(error=>console.log("element not found " +error));




