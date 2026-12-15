let arr=[4,9,10,45,56,90,12];
let temp=new Array(arr.length)

let i=arr.length-1;

for(let j=0;j<temp.length;j++){
    temp[j]=arr[i]
    i--
}

console.log(temp)