let arr=[4,9,10,34,10,34,9,100,67];
 
let unique=[]

for(let i=0;i<arr.length;i++){
    if(!unique.includes(arr[i])){
        unique.push(arr[i])
    }
}

console.log(unique)