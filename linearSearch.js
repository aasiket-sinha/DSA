let arr=[5,9,10,67,89]
let t=67
let index=-1

for(let i=0;i<arr.length;i++){
    if(arr[i]===t){
        index=i
        break
    }
}

console.log(index===-1? "element not found": `element found at index ${index}`)