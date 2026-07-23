//CallByRef

let user = {
    name:"sand",
    age:30,
    city:'LA'
};

/**
 * 
 * @param {object} usrOBj 
 */
function printUser(usrOBj){

    console.log(usrOBj);
    usrOBj.age=40;
    console.log(usrOBj);

};

printUser(user);
console.log(user.age);