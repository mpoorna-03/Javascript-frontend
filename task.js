// 1. Print numbers from 1 to 10 using a for loop.
// for(let i=1;i<=10;i++)
//     console.log(i)

// 2.Print even numbers from 1 to 20
// for(let k=1;k<=20;k++){
//     if(k=k%2==0){
//         console.log(k)
//     }
// }

// 3.Print Odd numbers from 1 to 15

//    for(let k=1;k<=20;k++){
//     if(k=k%2!=0){
//         console.log(k)
//     }
// } 
// // 4.Print numbers from 10 to 1.
// for (let l=10;l>=1;l--){
//     console.log(l)
// }
// // 5.Find the sum of numbers from 1 to 5.
// for(let j=0;j<=5;j++){
//     console.log(j)
// }
// // 6.Print the multiplication table of 5.
// for(let m = 1;m<=12;m++){
//     console.log(m*5)
// }

// // Functions
// // let i=5
// // for(let k=1;k<=10;k++){
// //     console.log(`${j} x ${i}=${i*k}`)
// // }

// // function multiplication(num){
// // for(let k=1;k<=10;k++){
// //     console.log(`${j} x ${i}=${i*k}`)
// // }
// // }
// // multiplication(20)

// // 7.Print all the numbers from 1 to 50 which is divisible by 5.
// for (let i=1;i<=50;i++){
//     if(i%5==0){
//         console.log(i)
//     }
// }

// let num=5
// for (let i=1;i<=10;i++){
//         console.log(i,"+",num,"=",i+5)
//     }

// function addition(num){
//     for(let i=1;i<=10;i++){
//         console.log(`${i}+${num}=${i+num}`)
//     }
// }
// addition(5)

// // 8.Print the Square of numbers from 1 to 10
// for (let s = 1; s<=10;s++){
//     for(let t=1;t<=10;t++){
//         console.log("Square of", s*t)
//     }
// }
// // 9.Print all the numbers from 1 to 30 that are divisible by both 2 and 3.
// for(let p=1;p<=30;p++){
//     if(p%2==0 && p%3==0){
//         console.log("even and odd numbers are",p)
       
//     }
// }
// 10.Find the factorial number for 5
// let fact =1
// let n =5
// for(i=1;i<=n;i++){
//     fact*=i
//     console.log(fact)
// }
//     console.log("Factorial of",n,"is",fact)

//     function Factorial(num){
//         let factorial =1
//         if(num==0){
//             return 1
//         }
//         for(let i = num;i>0;i--){
//             factorial*=i

//         }
//         return factorial
//     }
//     console.log("Factorial of 1",factorial(1))
//     console.log("Factorial of 0",factorial(0))
//     console.log("Factorial of 5",factorial(5))

//     let kid ={
//         name:"Ramu",
//         age:20,
//         subject
//     }
//     const findKidDetails =(child)=>{
//         let{name,age,subject} =child
//         let {subName}=subject
//         console.log(name,"name")
//         console.log(age)
//         console.log(subject)
//         console.log(subName)
//     }
//     // findKidDetails(kid)
//     const numbers =[10,20,30]
//     let[a,b,c] = numbers
//     consolelog(a)

//     // spread and rest operator(...)
//     let arr1 =[1,2,3]
//     let arr2 =[11,12,13]
//     // [[1,2,3],[11,12,13]]
//     let arr3 =[...arr1,...arr2]
//     let arr4 =[...arr3,12,4,7]
//     console.log(arr3)
//     console.log(arr4)
//     object ={
//         a:"",
//         b:"",
//     }
//     object1 ={
//         a1:"",
//         b1:"",
//     }
//     let object2={...object,object1}
//     console.log(object2)
//     // spread-->break the array/object into individual elements.
//     // rest operator
// const[first,...rest]=[1,345,456,67,345]

// console.log(...rest)


// // call back functions

// function fetchData(callBack){
//     callBack("hii, hoe are you")
// }
// function message(msg){
//     console.log(msg)
// }
// fetchData(message)


// let promise = new Promise((resolve,reject)=>{
// let sucess = true;
// if(sucess){
//     resolve("sucess")
// }else{
//     reject("not sucess")

// }
// })
// promise.then((msg)=>console.log(msg))
// .catch((err)=>console.log(err))


// async function potoclick (){
//     await function callBack (){

//     }
// }
// potoClick(download)

for(let i =10;i>=1;i--){
    console.log(i)
}

function evenNum(n){
    if(n%2===0){
        console.log("even")
    }
    else{
        console.log("odd")
    }
}
evenNum(9)


function modifyArray(a){
// let arr1 =[1,2,3,4,5]

a.splice(2,1,"This not a number")
console.log(a)
}
modifyArray([1,2,3,4,5])


let marks =[89,60,85,95]
let total = 0
for (let i = 0; i<marks.length;i++){
    if(marks[i]>marks[0]){
        console.log("the greater number is:",marks[i])
    }
    total+=marks[i]
}
let average =total/marks.length
console.log(total)
console.log(average)

// function divisible(){
    for(let i =1;i<=30;i++){
        if(i%2===0 && i%3===0){
            console.log("divisible by 2 and 3 is:",i)

        }
    }
// }