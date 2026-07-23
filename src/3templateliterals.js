//template literals
//back tick: ``
//'' or ""  --- normaal string ---static string
//dynamic string -> ``
//${} -> placeholder

//** output in same form as we have intialized it */
let mesg = `hi this is my js code
                i love js
                        i wan to learn more
            i have experience in selenium`;

console.log(mesg);//hi this is my js code
               // i love js
                     //   i wan to learn more
          //  i have experience in selenium          

//**Output: if we want output I love 'javascript' coding.
//we cant use a double quote inisde a double quote, same for single qute. this is where bac tick helps.
console.log(`I love 'javascript' coding`); //I love 'javascript' coding
console.log('I love \'javascript\' coding');//I love 'javascript' coding
console.log("I love \"javascript\" coding");//I love "javascript" coding


//***dynamic values */
//we create a placeholder with $sign and pass the variable in curly braces.
let username = 'admin';
console.log(`welcome ${username}`);//welcome admin

let playerName = "Virat";

console.log(`//button[text='${playerName}']`);////button[text='Virat']
console.log(`//button[text="${playerName}"]`);////button[text="Virat"]

//**variables can be opearted in the same placeholder
let n1=100;
let n2=200;
console.log(`the sum of n1 and n2 is : ${n1+n2}`);//the sum of n1 and n2 is : 300

console.log(n1,n2); //100 200
//console log is taking parameters in the form of array. 

