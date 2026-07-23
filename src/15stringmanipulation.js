
let str = "Hello World";

//to find the length of the string
console.log(str.length);//11

//to find the index of a character in the string
console.log(str.indexOf("o"));//4

//to find the last index of a character in the string
console.log(str.lastIndexOf("o"));//7  

//to find the character at a specific index
console.log(str.charAt(0));//H

//to find a substring within the string
console.log(str.substring(0, 5));//Hello

//to replace a substring with another substring
//incase there is 2 world only first world will be replaced
console.log(str.replace("World", "JavaScript"));//Hello JavaScript
console.log(str.replace(/o/g, "a"));//Hella Warld
console.log("hi hi".replaceAll("hi", "hello"));//hello hello


//to check if the string includes a specific substring
console.log(str.includes("Hello"));//true

//to check if the string starts with a specific substring
console.log(str.startsWith("He"));//true

//to check if the string ends with a specific substring
console.log(str.endsWith("ld"));//true

//to convert the string to uppercase
console.log(str.toUpperCase());//HELLO WORLD

//slice method is used to extract a part of the string and return it as a new string
//starts with 0 and ends with 5 but does not include 5 -> 0 to 4
//it supports -negative indexing as well, where -1 refers to the last character of the string,
// -2 refers to the second last character, and so on.
console.log(str.slice(0, 5));//Hello
console.log(str.slice(-1));//d
console.log(str.slice(-4,-1));//orl
console.log(str.slice(-11,4));//Hell
let str1 = "hello"
console.log(str1.slice(-4,4));//ell

let str2 = "    hello    ";
console.log(str2.trimStart());//hello  
console.log(str2.trimEnd());//hello
console.log(str2.trim());//hello

//concat:
console.log("hello".concat(" ", "world"));//hello world

//padding
console.log("hello".padStart(10, "*"));//*****hello
console.log("hello".padEnd(10, "*"));//hello*****

//repeat
console.log("hello".repeat(3));//hellohellohello

//split
//it will return an array of substrings, split by the specified separator
console.log("hello world".split(" "));//[ 'hello', 'world' ]
console.log("hello world".split(" ")[0]);//hello
