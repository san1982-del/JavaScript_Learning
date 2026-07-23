let numArray= [1,2,3,4,5,2,6,7,3]

let count;
let r = 0;
let newnumArray=[];
for (i = 0; i<=numArray.length-1;i++){
    count=0;
        r = numArray[i];
      
        for(j=0; j<=numArray.length-1;j++){
            
            if(r === numArray[j]){
                count++;
        }

    }
    let alreadyCounted = false;
    for (k=0; k<i;k++){
            if(numArray[i]===numArray[k]){
                alreadyCounted=true;
                break;
            }  

    }
     
    if(!alreadyCounted && count>1)
        {
        console.log("count of " +r +" is " + count);
        }
 }


//capture the first value, strore it in array, increase the count by 1
//capture next value, check if its present in new array
//if present ignore it and increase the count by 1
//if not present add it and increase the count by 1