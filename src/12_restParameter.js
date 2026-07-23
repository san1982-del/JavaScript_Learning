

//var args : rest parameter : denoted by ...

//Incase we have to supply mutiple values for a single praramter in a function.
//... converts it into an array, so now it can store multiple values.

/**
 * 
 * @param  {...any} countryName 
 */
function selectfromDropDown(...countryName){

    console.log('select country :' + countryName);
    console.log(countryName.length);

    for(let e of countryName){

        console.log(e);
    }
};

selectfromDropDown('india'); //select country :india

//for below case we use rest parameter.
selectfromDropDown('india', 'USA','canada');//select country :india,USA,canada