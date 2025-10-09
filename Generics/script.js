// Function identity<T>(value: T): T likho.
// Function getFirstElement<T>(arr: T[]): T likho.
// Generic interface Box<T> likho jisme ek content ho.
// Function likho jo do generic arrays merge kare.
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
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
function Merge(a, b) {
    var mergearray = __spreadArray(__spreadArray([], a, true), b, true);
    console.log(mergearray);
}
Merge([1, 5, 8], [8, 7, 6]);
