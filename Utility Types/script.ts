// Q1
interface User{
    name:string;
    email:string;
    password:number;
}

// let user1: Partial<User> = {name:"Usman" , password:1524}
// console.log(user1)

// Q2
// let user2:Pick< User , 'name'| 'email'> = {name:"Ali" , email:"ali@gmail.com"} 
// let user3 :Pick<User ,'email' |'password'> ={'email':"name@gmial.com" , password :56565}
// console.log(user2);
// console.log(user3)


// Q3
// let user4:Omit<User , 'email'> = {name:"Ali" , password:232}
// console.log(user4)

// Q4
// let user5:Readonly<User> = {name:'don' ,email:'don@gmail.com' , password:3434}
// user5.password =56565