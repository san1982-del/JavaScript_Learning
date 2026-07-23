
//Destructuring:
//A clean way to extract the values from Arrays or Objects and simple way assign them to variables in single line.

//Array destructuring
let [a,b,c]= [10,20,30];
console.log(a);

let arr = [40,60,80];
let [x,y,z]= arr;
console.log(x,y,z);

let [p, , r] = arr;
console.log(p,r)
console.log(x,y,z);

let ar =[10,40];
let [a1, b1=50] = ar;
console.log(a1)//10
console.log(b1)//40

let num = [1,2,3,4,5,6];
let [a2, ...b2] = num;
console.log(b2);//[ 2, 3, 4, 5, 6 ]

//Object Destructuring
let user = {
    place:'india',
    age: 30,
    location: 'delhi'
};

//this function takes the object as argument
//it will only take the parmaters which are declared in the function from the object
//we pass the object parametrs  in curly braces {}
function placeorder({place, age}){
    console.log(place, age);
}

placeorder(user);//india 30
