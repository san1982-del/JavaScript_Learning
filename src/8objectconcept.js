//object --> non primitive data type
//reference type

//In object we always save value in key-value pair

let obj = {
    name:"sandeep",
    age:30,
    gender: 'M',
    location: "bali",
    address : {
        streetname: "sunnydrive",
        streetnum: 70,
        city:"london" 
    }

}
console.log(obj.address.city);

//Insert : cretae anew key-pair
obj.emailid = "ss@yahoo.com";
console.log(obj);

//delete - deleting a pair
delete obj.emailid;
console.log(obj);

//update - updating the pair
obj.name = "yuvi";
console.log(obj);