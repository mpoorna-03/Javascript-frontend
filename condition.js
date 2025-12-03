let num = 25
if(num%2!=0){
console.log("number is odd")
}
else{
    console.log("number is even")
}


let age=27

if(age < 13){
    console.log("is child")
}
else if(age >=13 && age<= 19){
    console.log("Is teenage")
}
else if(age >=20 && age<= 59){
    console.log("Is Adult")
}
else if(age = 60){
    console.log("Is Senior Citizen")
}

let day =1
let dayName="haii"
console.log(dayName)
switch(day){
    case 1:
        dayName="Sunday"
        break;
    case 2:
        dayName ="Monday"
        break;
    case 3:
        dayName ="Tuesday"
        break;
    case 4:
        dayName ="Wednesday"
        break;
    case 5:
        dayName ="Thursday"
        break;
    case 6:
        dayName ="Friday"
        break;
    case 7:
        dayName="Saturday"
        break;
        default:
            console.log("You Have Entered is Valid")

}

console.log(dayName)

for (let i = 1; i <= 15; i += 2) {
  console.log(i);
}

bignum="Poornima"
let count=0;
for(let i=1;i<=bignum.length;i++){
    count++;
}
console.log("count",count)


sum= 5
let coun=0;
for(let i=1;i<=sum;i++){
    coun+=i;
}
console.log("coun",coun)

let num1 = 0;
do {
  console.log("num1", num1);
  num1++;
} while (num1 < 2);

// function Greetings(num1){
//     console.log("haii")
//     do{
//         console.log
//     }
// }

// function features(student){
//     console.log
// }
