// // Assignment 14
// let age = 25
// console.log(typeof age)

// let no = "5"
// console.log(typeof no)

// // Assignment 15
// // Arithmetic Operators


// // Q1.
//  console.log(5 + 3 * 2);
// //  Q2. 
//  console.log((10 - 4) / 2);
// //  Q3. 
//  console.log(7 % 3);
// //  Q4.
//   console.log(2 ** 3);
// //  Q5.
//   let a = 10; a += 5; console.log(a);

// //  Comparison Operators

// // Q6.
//  console.log(10 > 5);
// //  Q7.
//   console.log(10 >= 10);
// //  Q8.
//   console.log(4 == '4');
// //  Q9.
//   console.log(4 === '4');
// //  Q10. 
//  console.log(5 != 6);

// //  Logical Operators
// // Q11. 
// console.log(true && false);
// //  Q12.
//   console.log(false || true);
// //  Q13. 
//  console.log(!true);
// //  Q14. 
//  console.log(10 > 5 && 8 < 3);
// //  Q15. 
//  console.log(7 < 10 || 10 < 7);



// //  Assignment Operators
// // Q16.

// let x = 8;

// x -= 3;

// console.log(x);


// // Q17.

// let y = 4;

// y *= 2;

// console.log(y);


// // Q18.

// let z = 10;

// z /= 5;

// console.log(z);


// // Q19.

// let n = 5;

// n %= 2;

// console.log(n);


// // Q20.

// let c = 2, b = 3;

// console.log(c++ + ++b);

// // Assignment 17
// let isLoggedIn=true
// let role = "admin"
// if(isLoggedIn){
//   console.log("user is logged in")
//   if(role==="admin")
//     console.log("Welcome admin you have full access")
// }
// else{
//   console.log("You have limited access")
// }

// // Assignment 18
// let choice = 4
// switch(choice){
//   case 1:
//     console.log("idli")
//     break;
//     case 2:
//       console.log("Vada")
//       break
//     case 3:
//       console.log("Pongal")
//       break
//     case 4:
//       console.log("Poori")
//       break
//     case 5:
//       console.log("Dosa")
//       break
//       default:
//         console.log("Invalid choice")
    
// }

// for (let num=2 ;num<=15;num++){
//   if(num%2 !=0){
//   console.log(num)
// }
// }


// // Assignment 19

// // 1. Print numbers from 1 to 10 using a for loop.
// for(let i=1;i<=10;i++)
//     console.log(i)
// // 2.Print even numbers from 1 to 20
// for(let k=1;k<=20;k++){
//     if(k=k%2==0){
//         console.log(k)
//     }
// }
// // 3.Print Odd numbers from 1 to 15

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
// // // 7.Print all the numbers from 1 to 50 which is divisible by 5.
// for (let i=1;i<=50;i++){
//     if(i%5==0){
//         console.log(i)
//     }
// }
// // // 8.Print the Square of numbers from 1 to 10
// for (let s = 1; s<=10;s++){
//     // for(let t=1;t<=10;t++){
//         console.log("Square of", s*s)
//     // }
// }
// // // 9.Print all the numbers from 1 to 30 that are divisible by both 2 and 3.
// for(let p=1;p<=30;p++){
//     if(p%2==0 && p%3==0){
//         console.log("even and odd numbers are",p)
       
//     }
// }
// // 10.Find the factorial number for 5
// let fact =1
// let m =5
// for(i=1;i<=m;i++){
//     fact*=i
//     console.log(fact)
// }
// // 11.Print numbers from 1 to 5 using a while loop.
// let r = 1
// while(r<=5){
//   console.log(r)
//   r++
// }
// //12. Print numbers from 10 to 1 using a while loop.

// let o= 10
// while(o>=1){
//   console.log(o)
//   o--
// }
// // 13.Use a do while loop to print numbers from 1 to 3
// let s= 1
// do{
//   console.log(s)
//     s++
  
// }while(s<=3)

// // 14.Use a while loop to calculate the sum of first 10 numbers.
// let i = 1
// let sum = 0
// while(i<=10){
//   sum +=i
//   i++
// }
// console.log(sum)
// // 15.Use a while loop to print the first 5 even numbers.
// let p = 1
// let count =0
// while(count<5){
//   if(p%2==0){
//     console.log(p)
//     count++
//   }
//   p++
// }
// // 16.Create an array of fruits and print each one using a for.
// let fruits =["Apple", "Orange", "Grapes"]
// for(let f of fruits){
//   console.log(f)
// }
// // 17.Create an array of numbers [2,4,6,8] and print each foreach ().
// let numbers =[2,4,6,8]
// numbers.forEach(function(num){
//   console.log(num)
// })
// // 18.Create an array of names and print each with "hello",foreach ()
// let string="hello"
// string.split("").forEach(function(str){
//   console.log(str)
// })
// // 19.Use a for of loop to count how many numbers in[].
// let array=[2,3,4,5,6,8]
// let count=0
// for(let arr of array){
//   count++
//   console.log(count)

// }
// // 20.Create an array of marks and use a loop to find the total.
// let marks =[85,95,100,75,60]
// let sum=0
// for(let i=0;i<marks.length;i++){
//   sum+=marks[i]
//   console.log("sum is",sum)
// }

// Assignment  20
// 1.what is a function in javascript?
// A function is a block of code designed to perform a specific task.

// // 2.How do you define a function?
// function greet(){
//     console.log("Hello")
// }
// // 3.What is the purpose of the returnkeyword?
// // Return keyword in javascript is used to send a value back from a function.

// // 4.Difference between function declaration and function.
// // A function created using the function at top level.and a function expression is a function stored  inside a variable.

// // 5.What is an arrow function?give one example.
// // an arrow function is a shorter and modern way to write functions in javascript.
// const add =(a,b) => a+b
// // 6.can a function call another function?
// // yes , a function can definitely call another function in JS.this is called function
// // calling or function composition and it is very common in programming.

// // 7.what happens if a function doesnot have a return statement?
// // if a function doesnot have a return statement then it automatically returns undefined.

// // 8.What is the scope of a variable declared inside a function?
// // the  variable is only accessible inside that function.


// function poorna(){
//     let a = 100
//     console.log(a)
// }
// poorna()
// // 9.write the syntax for calling a function.
// function marks(){
//     let a = 100
//     console.log(a)
// }
// marks()
// // 10.What does arguments mean inside a function?
// function add(x, y) {
//   console.log(x + y);
// }
// //  x and y are parameters that holds the place.the values we pass inside the function are arguments. 

// // 11.Create a function that takes a number and prints whether its even or odd

// function evenOdd(num){
//     console.log("the given number is:",num)
//     if(num%2==0){
//         console.log("even")
//     }
//     else{
//         console.log("odd")
//     }
// }
// evenOdd(4)
// evenOdd(13)
// // 12.Create a function that takes a number n and uses a loop to find the sum of numbers from 1 to n.
// let count =0
// function sumOfNumber(n){
//     console.log("The sum of n numbers:")
//     for(let i=1;i<=n;i++){
//         count+=i
//         console.log(count)
//     }
// }
// sumOfNumber(5)
// // 13.Write a function that returns the factorial of a number using for a loop.

// function factorial(n){
//     let count =1
//     console.log("The factorial of n number is:",n)
//     for(i=1;i<=n;i++){
//         count *=i

//     }
//     return count
// }
// console.log(factorial(5))
// // 14.Write a function that accepts an array and returns the sum of all numbers.
// function sumArray(arr){
//     let sum =0
//     for (let i =0;i<arr.length;i++){
//         sum += arr[i]
//     }
//     return sum
// }
// console.log(sumArray([1,3,4,5,6,7]))

// // 15.Write a function that uses if-else to find the largest among 3 numbers.
// function largestNumber(arr){
//     let max=arr[3]
//     for(let i=1;i<arr.length;i++){
//     if(arr[i]>max){
//         max = arr[i]
        
//     }
//     return max
// }
// }
// console.log(largestNumber([3,10,6,25,12]))
// // 16.Create a function that takes an array and returns how many numbers are even.
// function evenArray(arr){
//     let even = 0
//     for (let i=0;i<arr.length;i++){
//         if(arr[i]%2==0){
//             even++
//         }
//     }
//     return even 
// }
// console.log(evenArray([3,10,6,25,12]))
// // 17.Write a function that takes a string and returns its reverse using a loop.

// function reverseString(str){
//     let split = str.split("").reverse().join("")
// return split
// }
// console.log(reverseString("Poornima"))

// // 18.Create a function that prints the multiplication table of any number given as argument.
// function multiplication(m){
//     for(let i =1;i<=12;i++){
//         console.log(`${m} x ${i} = ${m*i}`)

//     }
// }
// multiplication(5)


// // 19.Create a function that checks if a number is prime or not using a loop and condition.

// function primeOrNot(n){
//     let prime="Its Prime "
//     for(let i=2;i<n;i++){
//         if(n%i===0){
//             prime ="Its not prime"
//             break
//         }
      
//     }
//     return prime
// }
// console.log(primeOrNot(67))
// // 20.Write a function that takes a student's mark and prints "Pass" if>=35,otherwise fail.
// function marks(m){
//     if(m>=35){
//         console.log("Student is Pass")
//     }
//     else{
//         console.log("Student is fail")
//     }

// }
// marks(25)

// // 21.Create a function that uses a loop to find the sum of all odd numbers from 1 to 20.
// function oddNumber(){
//     let count =0
//     for(let i =1;i<=20;i++){
//          if(i%2!=0){
//             count+=i
            

//     }
//     }
//    console.log("the odd numbers from 1 to 20 is:",count)
// }
// oddNumber()


// // 22. Write a function that converts celsius to fahrenheit.
// function celsiusFahrenheit(c){
//     let fahrenheit = (c* 9/5)+ 32
//     console.log("Celsius to fahrenheit",c,"is:",fahrenheit)
// }

// celsiusFahrenheit(25)

// // 23.Write a function that calculates the average of numbers in an array.
// function averageArray(arr){
//     let sum =0
//     for(let i =0;i<arr.length;i++){
//         sum+=arr[i]
        
//     }
//     let average =sum/arr.length
// console.log("the average of given array is:",average)
// }
// averageArray([23,4,5,7,8])
// // 24.Write a function that prints this pattern using a loop.
// // *
// // **
// // ***
// // ****
// // *****
// function pattern(n){
    
//     for(let i = 1;i<=n;i++){
//         let row=""
//         for(let j=1;j<=i;j++){
//         row +="*"
//     }
//     console.log(row)
// }
// }
// pattern(5)


// // 25.Create a function that takes a letter and prints if it is a vowel or consonant.
// function vowels(letter){
//     let vowels ="aeiou"
//     let firstchar = letter[0].toLowerCase()
//     if(vowels.includes(firstchar)){
//         console.log(letter,"is vowel")
//     }
//     else{
//         console.log(letter,"is a consonant")
//     }

// }
// vowels("elephant")

// // Assignment -21

// // 1.Create an array of 3 students and add one more using push().
// let students =["Poornima", "Prasath","Naveen"]
// students.push("vinoth")
// console.log(students)
// // 2.Remove the last element from an array using pop().
// let a = [1,2,3,4,5]
// a.pop(4)
// console.log(a)
// // 3.Add one element at the start using unshift().
// let b=[34,56,12,56,45]
// b.unshift(67)
// console.log(b)
// // 4.Remove the first element using shift().
// let c=[34,56,12,56,45]
// c.shift()
// console.log(c)
// // 5.Print all elements of an array using a for loop.
// let arr = [12,34,56,90,23]
// for(let i =0;i<arr.length;i++){
//     console.log(arr[i])
// }
// // 6.Print all elements using for of loop.
// let d = [1,2,3, 4,5 ,6]
// for(let i of d){
//     console.log(i)
// }
// // 7.Print all elements using for in loop.
// let e = [13,45,78,73]
// for(let i in e){
//     console.log(e[i])
// }
// // Assignment 23
// //1. Print all elements of an array using a for loop.
// let arr = [12,34,56,90,23]
// for(let i =0;i<arr.length;i++){
//     console.log(arr[i])
// }
// //2. Print all elements using for...of.
// let d = [1,2,3, 4,5 ,6]
// for(let i of d){
//     console.log(i)
// }

// //3. Find the sum of numbers in an array.
// let array =[1,2,3,4]
// let sum =0
// for (let i=0;i<array.length;i++){
//     sum+=array[i]
// }
// console.log(sum)
// //4. Find the maximum number in an array.
// let maxArray =[35,78,12,65]
// let max = maxArray[0]
// for(let i=1;i<maxArray.length;i++){
//     if(maxArray[i]>max){
//         max=maxArray[i]
//     }
// }
// console.log("The maximum number in an array is:",max)
// //5. Count how many numbers are even.
// let even =[23,24,64,73,86]
// let count =0
// for (let i =0;i<even.length;i++){
//     if(even[i]%2===0){
//         count++
//     }
// }
// console.log(count)
// //6. Use map() to create a new array with each element doubled.
// let ele=[1,2,3,4,5]
// let doubled =ele.map(function(num){
//     return num*3
// }
// )
// console.log(doubled)
// console.log(ele)
// //7. Use filter() to create an array of only even numbers.
// let elem=[1,2,3,4,5,6]
// let evenNum =elem.filter(n=>n%2===0)
// console.log(evenNum)

// //8. Use reduce() to find the total sum of numbers in an array.
// let eleme= [1,2,3,4,5]
// let sumNum = eleme.reduce(function(acc,curr){
//     return acc+curr
// },0)
// console.log(sumNum)

// // Assignment 24
// // 1.Create an object named person with properties name, age, and city.
// let person ={
//     Name:"Poornima",
//     age:22,
//     Properties: ["lulu Restaurant", "Swarna Guesthouse"],
//     City:"Bangalore",
// }
// console.log(person)
// // 2.Print all properties of the person object using console.log().
// console.log(person.Properties)
// // 3.Access and print only the name property.
// console.log(person.Name)
// // 4.Change the value of the age property.
// person.age=25
// console.log(person)
// // 5.Add a new property gender to the person object.
// person.gender="Female"
// console.log(person)
// // 6.Delete the city property from the object.
// delete person.city
// // 7.Check if a property email exists in the object.
// if(person.email!==undefined){
//     console.log("Mail exist")
// }
// else{
//     console.log("Doesn't exists")
// }
// // 8.Use Object.keys() to print all keys.
// console.log(Object.keys(person))
// // 9.Use Object.values() to print all values.
// console.log(Object.values(person))
// // 10.Use Object.entries() to print all key-value pairs.
// console.log(Object.entries(person))

// // Assignment 26
// // 1.Create an object student with name, age and grade.Print all values.
// let student ={
//     name:"Poornima",
//     age:"22",
//     grade:"A",
// }
// console.log(student.name,student.age,student.grade)

// // 2.Create an object car with brand,model,year.Print only the brand.
// let car ={
//     brand:"TOYOTO",
//     model:"inovo",
//     year:2024,
// }
// console.log(car.brand)
// // 3.Create an object mobile with 3 properties and add one new property later.

// let mobile = {
//   ram: "8GB",
//   rom: "256GB",
//   camers: "Triple Camera",
// };

// mobile.display = "4k";
// console.log(mobile);

// // 4. Create a book object and change its price property to a new value.

// let book = {
//   name: "Chumma Book",
//   price: 100,
// };

// book.price = 220;
// console.log(book);

// // 5.create an object employee and check if the key "salary" exists using an operator.
// let employee={
//     name:"Poornima",
//     salary:20000,
// }
// if(employee.salary){
//     console.log("Salary exists")
// }
// else{
//     console.log("Salary don't exist salary")
// }
// console.log("salary" in employee, "exist")
// // 6.Create an object product and delete the discount property using delete.
// let product ={
//     name:"handkey",
//     amount:20,
//     discount:0.1,

// }
// delete product.discount
// console.log(product)
// // 7.Create an object user with name and email.Print all keys using for in loop.
// let user ={
//     name:"Poornima",
//     email:"poorna2003@gmail.com"
// }
// for(let y in user){
//     console.log(user[y])
// }
// // 8.Create an object dog with breed and age.Print "Puppy" if age < 2.

// let dog = {
//   breed: "lab",
//   age: 1,
// };

// if (dog.age < 2) {
//   console.log("Puppy");
// } else {
//   console.log("dog");
// }
// // 9. Create an object calculator with two numbers and print their sum.

// let calculator = {
//   a: 1,
//   b: 2,
// };

// console.log(calculator.a + calculator.b);

// let calculator2 = {
//   a: 1,
//   b: 2,
//   sum: function () {
//     return this.a + this.b;
//   },
// };

// console.log(calculator2.sum());
// // 10.Create an object person with first name and last name.Print full name.
// let person={
//     first:"Poornima",
//     last:"Munirathinam",
// } 
// console.log(`${person.first}${person.last}`)
// // 11.Create an object marks with 5 subject marks.Find the total using loop.
// let marks = {
//   tamil: 92,
//   english: 85,
//   maths: 89,
//   science: 98,
//   social: 96,
// };

// let total = 0;
// for (let subjects in marks) {
//   total += marks[subjects];
// }

// console.log(total);
// // 12.Create an object bike and check if it has color property.
// let bike = {
//   name: "Royal Enfield",
//   color: "Black",
// };

// console.log("color" in bike ? "True" : "False");
// // 13.Create an object movie with title and rating.Print "Hit" if rating>8.
// let movie =[
//     {Name: "Dragon",rating:8.5},
//     {Name:"Kantara",rating:9},
//     {Name: "RRR", rating:7},
//     {Name:"Rolex",rating:6}]
// for(i =0;i<movie.length;i++){
//     if(movie[i].rating>8){
//         console.log(movie[i].Name,"HIT")
//     }
// }

// // 14.Create an object account with balance.Add rs.500 and print updated balance.
// let account ={
//     balance:1000,
// }
// let addAmount = 500
// console.log("Updated balance:",account.balance+addAmount)
// // 15.Create an object player with 3 stats.Print the highest value.
// let player=[
//     {pl:"1",stat : 80},
//     {p2:"2",stat: 75},
//     {p3:"3",stat:90}
// ]
// let highest =0
// for(let i=0;i<player.length;i++){
//     if(player[i].stat>highest){
//         highest = player[i].stat
//     }
// }
// console.log("The highest value is:",highest)
// // 16.Create an object game and print how many key it has.
//  let game =[{kabbadi:true},
//     {football:true},
//     {khokho:true},
//     {badmiton:true}
//  ]

// console.log(Object.keys(game).length)
// // 17.Create an object course and update the duration.
// let course ={name:"Full stack"}
// course.duration="6 months"
// console.log(course)
// // 18.Create an object teacher with name and subject.print "teacher teaches subject".
// let Teacher ={Name: "Gayathri",
//     subject:"Frontend"
// }
// console.log(Teacher.Name,"teaches",Teacher.subject)
// // 19.Create an object settings with theme and fontsize.change theme to dark.
// let settings ={theme:"lightblue",
//     fontsize:24
// }
// settings.theme="dark"
// console.log(settings)

// // 20.Create an object shopItem and check if price>100.print"Expensive" or"cheap".
// let shopItem =[{item:"maggi",price:50},
//     {item:"Icecream",price:150},
//     {item:"dates",price:170},
//     {item:"egg",price:80}
// ]
// for(let i=0;i<shopItem.length;i++){
//     if(shopItem[i].price>100){
//         console.log(shopItem[i].item,"expensive")
//     }
//     else{
//         console.log(shopItem[i].item,"cheap")
//     }
// }
// // Assignment 25
// // 1.Given an array of numbers, print only the numbers that are both even AND greater than 20
// // using a loop (no filter method).
// let array=[12,56,67,18,25,28,44,55]

// for(let i=0;i<array.length;i++){
//     if(array[i]%2===0 && array[i]>20){
//         console.log("Even and greater than 20 is",array[i])
//     }
// }
// // 2.You are given an array of student marks.
// // Write a loop that counts:
// // ● how many students passed (≥ 40)
// // ● how many failed (< 40)
// let marks=[45,50,80,25,60,30]
// let passcount=0
// let failcount=0
// for(let i=0;i<marks.length;i++){
//     if(marks[i]>=40){
//         passcount++
//     }
//     if(marks[i]<40){
//         failcount++
//     }
// }
// console.log("passed students",passcount)
// console.log("failed students",failcount)

// // 3.Using nested loops, print the following pattern for n = 4:
// // 1
// // 1 2
// // 1 2 3
// // 1 2 3 4
// let nu=4
// for (let i =1;i<=nu;i++){
//     let row =""
//     for(let j =1;j<=i;j++){
//         row+=j+" "

//     }
// console.log(row)
// }

// // 4. Given an array of products:
// // [{name:"Pen", price:20}, {name:"Book", price:80}, {name:"Bag", price:500}]
// // Print all product names where price is < 100 using a loop.

// let arr1 = [{name:"pen",price:20},
//     {name:"book",price:80},
//     {name:"bag",price:500}
// ]
// for(let i = 0; i<arr1.length;i++){
//     if(arr1[i].price<100){
//         console.log("price less than 100 is:",arr1[i].name)
//     }
// }
// // 5. Transform Using Loop (No map)
// // Given an array [2, 4, 6, 8], create a new array where every number is multiplied by
// // 3, using a loop (not map)

// let arr2=[2,4,6,8]
// let mul =3
// for(let i =0;i<arr2.length;i++){
//    arr2[i] =arr2[i] *mul

// }
// console.log(arr2)

// Assignment 27

// 1.Given an array of marks, write a program to find the highest and lowest value without
// using Math.max or Math.min.
let marks =[40,50,35,60,90]
let max =marks[0]
let min =marks[0]
for(let i =0;i<marks.length;i++){
    
    if(marks[i]>max){
        max =marks[i]

}
if (marks[i]<min){
    min=marks[i]
}
}
console.log("highest value is:",max)
console.log("lowest value is:",min)

// 2.Given two arrays:
// [1, 2, 3]
// [4, 5, 6]
// Merge them into one array without using spread operator or concat. (Use loop)
let arr1=[1,2,3]
let arr2=[4,5,6]
let arr3 =[]
for(let i=0;i<arr1.length;i++){
    arr3.push(arr1[i])
}
for(let i =0;i<arr2.length;i++){
    arr3.push(arr2[i])
}
console.log(arr3)

// 3.Given an array of names, count how many names start with the letter 'A' using a loop.



// // Assignment 35
// //  // 1. Create an array with 5 fruits and print it.

// let arr1 = ['Apple', 'Orange', 'Kiwi']
// console.log(arr1)
// for (fruits of arr1){
//     console.log(fruit)
// }
// arr1.map((element, index)=>{
// console.log(e, i)
// })

// // 2.Print the first and last element of an array
// let arr2 =["veggi","meat", "fruit", "egg","milk"]
// console.log(arr2[0])
// console.log(arr2[arr.length-1])

// // 3.Find the length of an array
