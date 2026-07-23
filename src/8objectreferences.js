let u1 = {
    name:"sandeep",
    age:30,
    gender: 'M',
    location: "bali",
};

let u2 = {
    name:"yuvi",
    age:12,
    gender: 'M',
    location: "france",
};

let u3 = {
    name:"shavi",
    age:17,
    gender: 'F',
    location: "canada",
};

console.log(u1);
console.log(u2);
console.log(u3);

console.log("+++++++++++++++++");

u1=u2;
console.log(u1);//yuvi
console.log(u2);//yuvi
console.log(u3);//shavi

console.log("+++++++++++++++++");

u2=u3;
console.log(u1);//yuvi
console.log(u2);//shavi
console.log(u3);//shavi

console.log("+++++++++++++++++");

u3=u1;
console.log(u1);//yuvi
console.log(u2);//shavi
console.log(u3);//yuvi