console.log('A')
console.log('B')
console.log('C')

setTimeout(()=>{
    console.log("hello I am here")
},20000)
console.log('E')
console.log('F')
console.log('G')

// setInterval(()=>{
//     console.log("hello I am shows every 2s")
// },2000)
console.log('H')
console.log('I')
console.log('J')

let count =0;
const id = setInterval(()=>{
    console.log("running....")
    count++
    if(count===5){
        clearInterval(id)
    }
},2000)

// alert("loading")
// const id1 = setInterval(()=>{
//     count++
//     alert("loading")
//     if(count===3){
//         clearInterval(id1)
//     }
// },3000)

const getName =()=>{
    return username= "Balu"
}
function greeting(){
    let name= getName()
}