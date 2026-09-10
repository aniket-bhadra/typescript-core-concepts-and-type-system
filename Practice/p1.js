"use strict";
const userName = "robin";
let role;
role = ["admin", 88];
const org = [22, "hi"];
//typing array
const id = [22, 33, 55, 66, 88, 88];
// id.push(true);
//mixed type array
const names2 = [55, "hello"];
const names3 = [true, 55, 4];
const allStudents = [
    {
        name: "rohit",
        id: 44,
    },
    {
        name: "virat",
        id: 24,
    },
    //   {
    //    name:"hardik",
    //    age:45 // error
    //   }
];
const riya = {
    name: "riya",
    age: 27,
    trust: true,
    //   isStudent: false,
};
const rohit = {
    name: "rohit",
    age: 32,
    address: {
        location: "slg",
        pin: 2475,
    },
};
const virat = {
    name: "virat",
    age: 37,
};
const user1 = "admin";
const user105 = {
    name: "robin",
};
const user106 = {
    name: "rio",
    id: 22,
    age: 55,
};
const user55 = {
    name: "harry",
    id: 66,
    age: 22,
};
user105.name = "something new";
// console.log(user105)
// user55.name = "something new";  -> error
// user55.id = 7;                   ->error
const user99 = {
    age: 55,
    id: 22,
    // name:"dd" -> error
};
const user112 = {
    age: 22,
    exist: false,
};
const user01 = {
    age: 30,
    id: 236,
    name: "robin",
};
user01.age = 44;
user01.name = "rohit";
// user01.id=55  ->error
// function testing(value: string) {
//   const a = {
//     name: "robin",
//     b:{
//       age:55
//     }
//   };
//   return a;
// }
function products(values) {
    const a = values[0];
    return a;
}
const list = ["hello", "hi", "robin"];
products(list);
