
let numArray= [1,2,3,4,5,2,6,7,3]

let newNumArray = [];

for ( i=0; i<= numArray.length-1; i++){
        let count = 0;
        if (newNumArray.includes(numArray[i])){
            continue;
        }
        let r = numArray[i];

        for(j=0; j<=numArray.length-1;j++){
            if (r===numArray[j]){
                count++;
            }

        }
        if(count>1){
        console.log("count of " +r+ " " +count);
        }
    newNumArray.push(numArray[i]);
}