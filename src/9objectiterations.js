//below object has another object and an array in it.

let obj = {
    name:"sandeep",
    age:30,
    gender: 'M',
    location: "bali",
    address : {
        streetname: "sunnydrive",
        streetnum: 70,
        city:"london" 
    },

    devices:['phone', 'laptop', 'ipad']

}

//for in loop: designed for object iterations

//object keys are always present in form of string

//key is storing the key property of the object i.e. name, age, gender
for (let key in obj){
    console.log(key, ':' , obj[key]);//we can not use u1.key.    
}
console.log(obj.devices.length);

