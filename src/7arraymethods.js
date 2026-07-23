let num = [10,20,30,40];

//push - it inserts the value after the highest index value, at the end.
console.log(num.push(50));
console.log(num); //[ 10, 20, 30, 40, 50 ]

//unshift - will add value at the lowest index, at the start
console.log(num.unshift(50));
console.log(num); //[ 50, 10, 20, 30, 40, 50 ]

//pop - last value will be removed and it also return that value
let i = num.pop();//i = 50
console.log(num); //[ 50, 10, 20, 30, 40 ]

//shift - will remove the first value and returns it as well.
let j = num.shift();
console.log(j);//j=50
console.log(num); //[ 50, 10, 20, 30, 40 ]

//above methods works at the corners

//splice : 1st parameter is starting index, 2nd parameter is how many values to be removed from 1st parameter
//3rd parameter is the value to be inserted after first parameter.
let fruits = ['apple', 'grapes', 'banana', 'cherry'];
console.log(fruits);
fruits.splice(1,2,"tomato");
console.log(fruits);//[ 'apple', 'tomato', 'cherry' ]

//indexof : give me the value and it will return the first occurence index of the value in array.
 
let myfruits = ['apple', 'grapes', 'banana', 'apple', 'cherry', 'apple', 'grapes', 'apple'];
console.log(myfruits.indexOf('banana', 0));//2
console.log(myfruits.indexOf('apple', myfruits.indexOf('apple', 0)+1));//3
let p = myfruits.indexOf('apple', myfruits.indexOf('apple', 0)+1);
console.log(myfruits.indexOf('apple', p+1));//5

let count=0;
let u = 0;
for(ez of myfruits)
{
    if (ez ==='grapes'){
        r = myfruits.indexOf('grapes', u);
        console.log(r);
        ++count;
        u=r+1;
    }
}

console.log(count);

let myNum = [0,1,0,1,0,1,0,1,0,1];
let countPass=0;
let countFail = 0;
for(ez of myNum)
{
    if (ez == 0){
        ++countPass;
    }else if(ez==1){
        ++countFail;
    }
}

console.log("Testcase pass count is: " + countPass);//Testcase pass count is: 5
console.log("Testcase fail count is: " + countFail);//Testcase fail count is: 5

//reverse a string
//using for index loop
let tool = "playwright";
let toolArray = Array.from(tool);
let r= toolArray.length-1;
for(let j=r; j>=0; j--){
//console.log(toolArray[j]);
}

//reverse a string
//using for of loop
let r1= toolArray.length-1;
for(e of toolArray){
console.log(toolArray[r1]);
r1--;
}

//counting duplicate when parameter is a number from an Array
//let myNumber = [1,2,3,4,2,4,6,1,7,3,9,0,2,4];
function countDuplicate(num){
 let count =0;
    for(e of myNumber){
        if (e===num){
            count++;
        }
    }
return count;
}
let actualCount = countDuplicate(2);
console.log(actualCount);

let myNumber = [1,2,3,4,2,4,6,1,7,3,9,0,2,4];
//counting duplicate when parameter is a numberArray
function countDuplicateFromArray(numArray1){
 let count =0;
 let indexcount =0;

 if (numArray1.length<0){
    
 }
    for(e of numArray1){
        if(e===num1){
             let r = numArray1.indexOf(e, indexcount);
            count++;
            indexcount=r+1;
        }
    }
return count;
}
let actualCount1 = countDuplicateFromArray(myNumber);
console.log(actualCount1);