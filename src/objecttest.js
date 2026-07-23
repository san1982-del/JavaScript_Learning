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

u1=u2;

let u3 = {};
console.log(u3); //{}

u3=u1;
console.log(u3); //{ name: 'yuvi', age: 12, gender: 'M', location: 'france' }

