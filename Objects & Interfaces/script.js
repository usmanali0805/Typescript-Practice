// Q1
// interface user {
//     name: string,
//     age: number,
//     email: string
// }
var products = [
    { id: 1, name: "Smartphone", price: 50000, inStock: true },
    { id: 2, name: "Laptop", price: 120000, inStock: false },
    { id: 3, name: "Shoes", price: 4000, inStock: true },
    { id: 4, name: "Watch", price: 10000, inStock: true }
];
products.map(function (e) { return console.log(e.name); });
