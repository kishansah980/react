// //Enum

// enum WeekDays {
//     Sunday = 5,
//     Monday,
//     Tuesday
// }


// console.log(WeekDays.Monday)


// //example no 2 

// enum Role{
//     Admin = "admin",
//     Student = "student",
//     Mentor = "mentor"
// }

// let data = {
//     name : "admin",
//     role : "admin",
//     email : "admin@1234.com"
// }

// if(data.role==Role.Admin){
//  // access to Dashboard 
// }

// // Tuple

// let arr: readonly  [number,string ] = [12,"shdajkshdkj"]

// // let [count,setCount ] = useState()

// // arr.push(45)


// //Union 
// let salary : number | string = "50000"


// //interface 

// //  interface user {
// //     username : string
// //     password : number
// //  }

// let user : {
//     name :  string
//     username : string
//     eamil : string
//     age : number
//     phone : number
//     permission : string[]
// }


// // user = {
// //    name : "shaan",

// // }


// //Admin - username , role , permission
// //Student - courses , name , class , email , phone ,role ,username
// // Mentor -  username , name , classes , email , phone 



// ///

// interface User {
//     username : string,
//     role : string
// }

// // Admin 

// interface Admin extends User {
//     permission : string[]
// }


// interface Student extends User { 
//     courses : string[],
//     name : string,
//     class : number,
//     email : string,
//     phone : number
// }

// interface Mentor extends User { 
//     classes : number[]
//     name : string
//     phone : number
// }


// const Shaan : Mentor = {
//     classes : [1,2,4,5],
//     name : "Shaan Koser",
//     role : "mentor",
//     phone : 123456,
//     username : "shaan123"
// }

// generics 

//dom manipulation in ts  - mcqs 

// let anchor = document.querySelector("a")

// let anchor = document.querySelector(".nav")! 

// let allAnchors = document.querySelectorAll(".nav")
// let allAnchors = document.getElementsByTagName("h1")



//genrics 
//event handing in ts via dom manipulation































