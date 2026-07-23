
//in class let, var are not applicable
class Employee{

//class variables
    name;
    salary;
    age;
    isPerm;

//constructor : Only one constructor is allowed in JS.
//it does not have any name, only constructor keyword
constructor(name, salary, age, isPerm){
    this.name = name;
    this.age = age;
    this.salary = salary;
    this.isPerm = isPerm;
    };

    //methods - functions created inside the class.
    study(){
        console.log(`${this.name} is studying here...`);
    }

};

//object of the Employee class: using new keyword
let e1 = new Employee('tom', 30, 12.33, true);
e1.study();//tom is studying here...

