"use strict";
// manaully giving type
let myName = "Bob";
let dinner = "pizza";
let person11 = {
    name: "jon",
    age: 46,
    isStudent: false,
};
let person21 = {
    name: "jil",
    age: 56,
    isStudent: true,
    address: {
        street: "any street",
        city: "any city",
        country: "AUS",
    },
};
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
const choclate = {
    id: 1,
    name: "hungers",
};
console.log(choclate);
const cake = {
    id: 2,
    name: "blueberry",
};
console.log(cake);
const users2 = [
    { id: 1, username: "jon_doe", roll: "member" },
    { id: 2, username: "jane_smith", roll: "Admin" },
    { id: 3, username: "alex_roy", roll: "contributer" },
    { id: 4, username: "charlie_watson", roll: "member" },
];
function updateUsers(id, updates) {
    const selectedUser = users2.find((user) => user.id === id);
    if (!selectedUser) {
        console.log("user not found");
        return;
    }
    Object.assign(selectedUser, updates);
}
//example updates
updateUsers(1, { username: "new_jon_doe" });
updateUsers(4, { roll: "contributer" });
// console.log(users2);
