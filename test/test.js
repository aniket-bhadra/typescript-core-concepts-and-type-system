"use strict";
let people11 = [
    {
        name: "jon",
        age: 46,
        isStudent: false,
    },
    {
        name: "jil",
        age: 56,
        isStudent: true,
    },
];
// console.log(people11);
let value22 = 1;
function returnUser(user) {
    const newUser201 = Object.assign({ id: 1, username: "rohit" }, user);
    // user.id=1;
    return newUser201;
}
returnUser({
    // username: "rohit",
    role: "Admin",
});
