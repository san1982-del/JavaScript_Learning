//printing reversse array using for of loop

let num = [10,20,30,40];
let k = num.length-1;
for (let e of num){
    console.log(num[k]);
    k--;
}

for (let h of num){

    let z = num.length-1 - num.indexOf(h);
    console.log(num[z]);
    z--;
}