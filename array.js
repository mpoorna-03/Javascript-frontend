let arr =[1,2,3]
let doubleArr = arr.map(num => num*2)
console.log("arr",arr)
console.log("doubleArr",doubleArr)

let evenNum = arr.filter((num)=> num%2 ===0)
console.log("evenNum",evenNum)

// let name =["Poornima",'Sanjana','Sangeetha']
// let num =[1,2,3]

let bignum = arr.find(num=> num >2)
console.log("bignum",bignum)


// splice
// let array = [1, 2, 4, 5];
// array.splice(startingIndex, deleteElement, addingElement);

let array = [1, 2, 4, 5];
array.splice(2, 0, 3);
console.log(array);

let arr2 = [10, 20, 30, 40, 50];
arr2.splice(2, 1);
console.log(arr2);

let arr3 = [5, 10, 15];
arr3.splice(1, 1, 20);
console.log(arr3);

let arr4 = [5, 10, 5, 20, 5];

// Terenary operator
let newarr4 = arr4.map((num) => (num === 5 ? 5 : "not five"));
console.log(newarr4);
let newarr5 = arr5.map((num) => (num === 5 ? 5 :num));
console.log(newarr5);


let arr6=["A","B","C","D"]
let index=arr6.map((Alphabet,i)=>{
    if(Alphabet ==="B"){
        return i
    }
})

function indexFind(arr,alphabet){
    for(i in arr){
        if(arr[i]===alphabet){
            return i
        }
    }
}
console.log(haii)
console.log(indexFind(arr6,"B"))

// REDUCE
let arr7 =[123,34,345,76]

let sum = arr7.reduce((total,element)=>
total+= element
)
console.log(sum)

let arr8= [1,25,31,4]
arr8.sort((a,b)=>a-b)
arr8.sort((a,b)=>b-a)
console.log(arr8)