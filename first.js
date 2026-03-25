"use strict";
// manaully giving type
let myName = "Bob";
let dinner = "pizza";
//tuple type
//contains fixed amount value & types that defined during declaration
let roles;
roles = [25, "jon"];
let newA = [2, "s"];
let newA1 = [2, "s"]; // ✅ Valid  
let newB1 = ["s", 2]; // ❌ Error (wrong order)  
// Unlike regular arrays, tuples enforce both type and order of elements.
// function testing(): never {
//   console.log("Ss");
// }
let gammer = "something";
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
    { username: "jon_doe", role: "member" },
    { username: "bob_watson", role: "admin" },
    { username: "angle_roy", role: "guest" },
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
const user101 = {
    name: "sri",
    id: 25,
    hobby: "singging",
};
let nextUserId = 1;
const users2 = [
    { id: nextUserId++, username: "jon_doe", role: "member" },
    { id: nextUserId++, username: "jane_smith", role: "Admin" },
    { id: nextUserId++, username: "alex_roy", role: "contributer" },
    { id: nextUserId++, username: "charlie_watson", role: "member" },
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
// updateUsers(1, { username: "new_jon_doe" });
// updateUsers(4, { role: "contributer" });
function addNewUser(newUser) {
    const user102 = Object.assign({ id: nextUserId++ }, newUser);
    users2.push(user102);
    return user102;
}
addNewUser({
    username: "joe_roy",
    role: "member",
});
console.log(users2);
