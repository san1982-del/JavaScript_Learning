//++
//--

//post ( later/after) increment:
let a = 1;
let b = a++;
console.log(a);//2
console.log(b);//1

let x =-99;
let y = x++;
console.log(x);-98
console.log(y);-99


let total = 10;
console.log(total++);//10
console.log(total);//11

//pre ( before/first) increment:
let p = 1;
let q = ++p;
console.log(p);//2
console.log(q);//2

let p1 =-999;
let q1 = ++p1;
console.log(p1);-998
console.log(q1);-998


let total1 = 10;
console.log(++total1);//11
console.log(total1);//11
