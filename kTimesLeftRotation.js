let arr=[5,9,10,34,78,99,100]


for(let j=1;j<=4;j++){
let temp=arr[0]

for(let i=1;i<arr.length;i++){
    arr[i-1]=arr[i]
}

arr[arr.length-1]=temp


}


console.log(arr)