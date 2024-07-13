"use strict";
// manaully giving type
let myName = "Bob";
let dinner = "pizza";
// helpful when creating objects
// type Person = {
//   name: string;
//   age: number;
//   isStudent: boolean;
// };
// let person1: Person = {
//   name: "jon",
//   age: 46,
//   isStudent: false,
// };
// let person2: Person = {
//   name: "jil",
//   age: 56,
//   isstudent: true,  //shows error
// };
//nested object types
// type Person = {
//   name: string;
//   age: number;
//   isStudent: boolean;
//   address: {
//     street: string;
//     city: string;
//     country: string;
//   };
// };
//another way of defining nested object types
// type Address = {
//   street: string;
//   city: string;
//   country: string;
// };
// type Person = {
//   name: string;
//   age: number;
//   isStudent: boolean;
//   address: Address;
// };
// let person1: Person = {
//   name: "jon",
//   age: 46,
//   isStudent: false,
//   address: {
//     street: "any street",
//     city: "any city",
//     country: "AUS",
//   },
// };
// let person2: Person = {
//   name: "jil",
//   age: 56,
//   isStudent: true,
//   address: {
//     street: "any street",
//     city: "any city",
//     country: "AUS",
//   },
// };
//optional properties
// type Address = {
//   street: string;
//   city: string;
//   country: string;
// };
// type Person = {
//   name: string;
//   age: number;
//   isStudent: boolean;
//   address?: Address; //optional property
// };
// let person1: Person = {
//   name: "jon",
//   age: 46,
//   isStudent: false,
// };
// let person2: Person = {
//   name: "jil",
//   age: 56,
//   isStudent: true,
//   address: {
//     street: "any street",
//     city: "any city",
//     country: "AUS",
//   },
// };
// //!!!!!!!!!!!!!!!!!!! optional properites inside an function parameter needs to learn
// function displayInfo(person) {
//   console.log(`${person.name} lives at ${person.address?.street}`); //!!!!!error
// }
// displayInfo(person1);
//typing arrays
let ages = [22, 55, 66];
let person1 = {
    name: "jon",
    age: 46,
    isStudent: false,
};
let person2 = {
    name: "jil",
    age: 56,
    isStudent: true,
};
// let people: Person[] = [person1, person2];
//!!!!!! learned later----------> another syntax for same purpose--
let people = [person1, person2];
const users = [
    { username: "jon_doe", roll: "member" },
    { username: "bob_watson", roll: "admin" },
    { username: "angle_roy", roll: "guest" },
];
//// function return types
function fetchUserDetails(username) {
    const user = users.find((user) => user.username === username);
    if (!user)
        throw new Error(`${username} not found`);
    return user;
}
//Ts-specfic types:
//void
// In TypeScript, a function with a void return type can return undefined or have no return statement.
function addNewPizzas(pizzaObj) {
    menu.push(pizzaObj);
}
//any
let value = 5; //turns of typescript checking, if any time we want to temporarily get rid warning of Ts, then use it.but better not use it.if you have value where you dont know the type of it, use another Ts specfic type--unknown-------!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!needs to learn
value = "jjj";
value.toLowerCase();
