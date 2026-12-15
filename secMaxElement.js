let arr=[5,9,10,45,78,90,123];
let max=-Infinity;
let secMax=-Infinity;
 for(let i=0;i<arr.length;i++){
    if(arr[i]>max){
        secMax=max;
        max=arr[i]
    }
    else if(arr[i]>secMax && arr[i]!=max){
        secMax=arr[i]
    }
 }


 console.log(secMax)