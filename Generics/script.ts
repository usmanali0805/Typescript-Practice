// Function identity<T>(value: T): T likho.
// Function getFirstElement<T>(arr: T[]): T likho.
// Generic interface Box<T> likho jisme ek content ho.
// Function likho jo do generic arrays merge kare.



// Q1
// function identity<T>(value:T):T{
//     return value
// }

// console.log(identity("Pakistan"))
// console.log(identity("Karachi"))
// console.log(identity("Manzoor Colony"))

// Q2
// function getFirstElement <T>(arr:T[]):T{
//     return arr[0];
// }

// console.log(getFirstElement([8,4,9,5,7,6,1,1]))

// Q3
// interface Box<T>{
//     content:T
// }

// Q4
// function Merge<T>(a:T[] ,b:T[]):void{
//     const mergearray = a.concat(b)
//     console.log(mergearray)
// }
// Merge([1,5,8],[8,7,6])


function Merge<T>(a:T[] ,b:T[]):void{
    const mergearray = [...a , ...b]
    console.log(mergearray)
}
Merge([1,5,8],[8,7,6])
