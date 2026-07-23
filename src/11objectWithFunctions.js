//this keyword : will help us to get the property of the object in any method in that object.
//we can use objectname.property as well.

let obj = {
    name:"sandeep",
    age:30,
    gender: 'M',
    location: "bali",

    //functions: behavior
    //we dont specify function keyword while creating function inside the object.
    coding() {
        console.log("user is coding ....." + this.age);
        this.travel();
    },

    travel() {
        console.log("user is traveling ....."+ obj.age);
    }

};

console.log(obj);
console.log(obj.gender);
obj.coding();
obj.travel();


