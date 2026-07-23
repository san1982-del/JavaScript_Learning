import { Car, BMW } from './18_cardesign.js';


let bmw = new BMW();
bmw.autoParking();//Individual method
bmw.refuel();//inherited method
bmw.start();//overridden method
bmw.stop();//inherited method

console.log("===============");

let car = new Car();
car.start();
car.stop();
car.refuel();
