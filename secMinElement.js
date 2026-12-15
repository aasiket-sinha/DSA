let arr=[5,0,9,-6,-80]

let min=Infinity
let secMin=Infinity
  for(let i=0;i<arr.length;i++){
    if(arr[i]<min){
        secMin=min
        min=arr[i]
    }
    else if(arr[i]<secMin && arr[i]!=min){
        secMin=arr[i]
    }
  }

  console.log(secMin)