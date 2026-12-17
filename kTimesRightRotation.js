let arr=[5,9,10,45,78,99]


for(let j=1;j<=3;j++){

let temp=arr[arr.length-1]

for(let i=arr.length-2;i>=0;i--){
arr[i+1]=arr[i]
}

arr[0]=temp

}

console.log(arr)
