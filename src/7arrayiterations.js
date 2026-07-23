
let num = [10,20,30,40];

//to print all the values of array
//< lessthan, >greater than

//indexbased loop
for(i =0 ; i<=num.length-1; i++){

    console.log(num[i]);
}

for ( j = num.length-1; j>=0; j--){
    console.log(num[j]);
}

//for...of loop...it always moves in the forward direction.
for(let e of num){
    console.log(e);
}

//printing reversse array using for of loop
let k = num.length-1;
for (let e of num){
    console.log(num[k]);
    --k;
}

//for..in loop
//k below is representing the index of the array, so it iterates the index not the values
//k represents index
for(let k in num){
    console.log(k);
}

//this will print index number and its value
for(let k in num){
    console.log(k, num[k]);
}