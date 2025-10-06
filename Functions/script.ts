// Q1
// function multiply(a:number , b:number):number{
//     return a*b
// }

// console.log(multiply(5,5))

// Q2

// function greet(name:string ,age?:number ):void{
//     console.log(name , age)
// }
// greet ("ali" , 23)
// greet ("sheer" )

// Q3
// function calculateTax(amount: number, rate: number = 0.1):void{
//     console.log(amount*rate/100)
// }

// calculateTax(5000)

// Q4
// function reverseString(str: string): string{
//      const s = str.split('')
//     let a = s.reverse()
//     const d = a.join('')
//     return d
// }

// console.log(reverseString("Usman"))

// Q5
function sumArray(arr: number[]): number{
    let sum:number=0
    arr.map((e)=> sum+=e)
    return sum ;
}

console.log(sumArray([1,8,9,5,6,2,3]))