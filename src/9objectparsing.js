//JS object ----> JSON : serialization (marshelling)
//JSON ---> JS object : deserialization (unmarshelling)

//API Automation

//POST call: url, json
//we have json object which will be passed in POST call. 
//we will convert it into JSON through serialization
//JSON : javascript object notation
//api reseposne (JSON) ---> JS object :; deserialization


let obj = {
    name:"sandeep",
    age:30,
    gender: 'M',
    location: "bali"
}

//JSON is an instrinsic object available in node.js to use
//stringfy method: JS object value to a JSON. it returns a json string

//JS object to JSON string
let userJson = JSON.stringify(obj);
console.log(typeof userJson); // type is string
console.log(userJson); //{"name":"sandeep","age":30,"gender":"M","location":"bali"}

//JSON string to JS OBject
//parse method will convert json to js object and return an object
let userOBJ = JSON.parse(userJson);
console.log(userOBJ);//{ name: 'sandeep', age: 30, gender: 'M', location: 'bali' }

//Assertions
console.log(obj.name === userOBJ.name); //true

let customer = {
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

//JS object to JSON string
let custJson = JSON.stringify(customer);
console.log(custJson);

//JSON string to JS OBject
let custOBJ = JSON.parse(custJson);
console.log(custOBJ);

//Assertion
console.log(custOBJ.city === customer.city);
console.log(customer.devices.length == custOBJ.devices.length);

