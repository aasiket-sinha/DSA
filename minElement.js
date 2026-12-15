let arr=[5,0,-4,9,10,67];
let min=arr[0];

for(let i=1;i<arr.length;i++){
    if(arr[i]<min){
        min=arr[i]
    }
}


console.log(min)