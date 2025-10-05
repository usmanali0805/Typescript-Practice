// Q1
// let number = [1.2,3]

// // Q2
// let fruits = ["banana" , "mango"]
// fruits.push("apple")

// Q3

// let fruit:string[] = ["banana" , "mango" , "apple"]
// function ToUpercase (fruit:string[]){
//     let Upperfruit:string[]= []
//     for (const e of fruit) {
//         Upperfruit.push( e.toUpperCase())
//     }
//     return console.log(Upperfruit);

// } 

// ToUpercase(fruit)

// // Q4 
// let tuple = ["Usman" , 25 , true]
// console.log(tuple)

// Q5

var tuple:(string|number|boolean)[] = ["Usman" , 25 , true];
function intoString (tupl:(string | number | boolean)[]){
    let a:string[]
    a= tupl.map(e=> e.toString())
    return a
}
console.log(intoString(tuple))