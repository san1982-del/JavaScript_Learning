
let numArray= [1,2,3,4,5,2,6,7,3]


let newnumArray = [];
function checkduplicate(num){

    if (newnumArray.includes(num)){
        return;
    }
    let count=0;
    numArray.forEach((n)=>{
        if (n==num){
            count++;
        }
    });
    if(count>1){
        console.log("count of " +num +" is" +count);
        }
    newnumArray.push(num);
}
numArray.forEach((num) => checkduplicate(num));
