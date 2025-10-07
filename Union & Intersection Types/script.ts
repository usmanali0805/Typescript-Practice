// Q1
let id : number | string;

// Q2
function printId(id: number | string){}

// Q3
type person = {
    name:string;
    age:number;
}

type employee = {
    id:number;
    department:string
}

type staff = person & employee ;

const staffmember:staff = {
    name:"Usman Ali",
    age:25,
    id:121,
    department:"Computer Science"
}
console.log(staffmember)

// Q4

function narrowing(e:number|string|boolean):any{
     return typeof(e);
}
console.log(narrowing(false))
console.log(narrowing(54))
console.log(narrowing("ali"))