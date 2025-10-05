// Q1
// interface user {
//     name: string,
//     age: number,
//     email: string
// }

// Q2

// let user1: user = { name: "usman", age: 34, email: "us@WebGLUniformLocation.com" }
// console.log(user1)

// Q3

// function username(use: user): void {
//     console.log(use.name)
// }
// username(user1)

// Q4

interface product{
     id:number,
     name:string,
     price:number,
     inStock:boolean
}

const products: product[] = [
  { id: 1, name: "Smartphone", price: 50000, inStock: true  },
  { id: 2, name: "Laptop", price: 120000, inStock: false },
  { id: 3, name: "Shoes", price: 4000, inStock: true },
  { id: 4, name: "Watch", price: 10000, inStock: true }
];


products.map((e:product):void=> console.log(e.name))