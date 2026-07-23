//multi-level inheritance is allowed.
//Multiple inheritance is not allowed.
//Multiple child classes are allowed.
//child classes are siblings but cannot inherit each other property. They can acces through objects.
//Parent cannot Inherit anything from Child Class.
// # is used to define variable or function as private.


class Car{

    start(){
        console.log("car is started");
    }

    stop(){
        console.log("car is stopped");
    }

     refuel(){
        console.log("car is refueling");
    }

};

class BMW extends Car{

    //same name and same parameters is method overriding.
    start(){
        console.log("BMW is started");
    }

    autoParking(){
        console.log("BMW has Autoparking");
    }

};

// let bmw = new BMW();
// bmw.autoParking();//Individual method
// bmw.refuel();//inherited method
// bmw.start();//overridden method
// bmw.stop();//inherited method

// console.log("===============");

// let car = new Car();
// car.start();
// car.stop();
// car.refuel();
//car.autoParking();//error- cannot access from child class

//export: to access outside the file
export{Car, BMW};


//OOP:
//1. Inheritance: yes
//2. method overriding: yes
//3. object/class: yes
//4. encapsulation: yes
//5. public-private: yes
//6. abstraction/interface: No
//7. method/contructor overloading : No
