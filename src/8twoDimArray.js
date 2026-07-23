//two dimensional array

let m = [

    [1,2,3],
    [10,20,30],
    [100,200,300]

];

for(i = 0; i<m.length; i++){
    for (j=0; j<m[i].length; j++){

        //process.std.write(`${m[i][j]} `)
        console.log(m[i][j]);
    }
       console.log()
}

console.log(m)

//jagged Array: in these arrys column numbers are not equal for the rows