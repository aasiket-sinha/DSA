let arr=[5,30,90,56,78,91]
let t=91
let st=0
let en=arr.length-1
let index=-1

while(st<=en){
    let mid=Math.floor((st+en/2))
    if(arr[mid]===t){
        index=mid
        break
    }
    else if(arr[mid]<t){
        st=mid+1
    }
    else{
        en=mid-1
    }
}

if(index===-1){
    console.log("element not found")
} else{
    console.log(`element found at ${index} index`)
}