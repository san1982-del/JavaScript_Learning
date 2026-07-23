
//Default : In JS we can have only one Default function
//Default function does not participates in destructuring.
//we write it ouside the curly brace while importing it.
//we can rename the default function or variable while importing
//we can also rename the normal variable or function while importing than we can use 'as' keyword.
//import * as utils from './utils.js'; ///this will import everything.
//we caccess variables using the name, above we will use utils.
//utils.default();

let name = 'tom';
export default function print(){
    console.log("default function");
}

export{name};