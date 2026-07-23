let x=10;
let y = 10;
z=x+y;
console.log(z);

function waitforWebElement(locator,timeout){
    return new Promise((resolve,reject)=>{

        setTimeout(()=>{

            let WebElement = `driver.findelement ${locator}`;
                resolve(WebElement);
        },timeout)
    });
}

function click(element){
    console.log('click on ' + element)
}

waitforWebElement("#loginbtn", 3000).then((result)=>{
    click(result);
})
