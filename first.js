// manaully giving type
var myName = "Bob";
var dinner = "pizza";
var person1 = {
    name: "jon",
    age: 46,
    isStudent: false,
};
var person2 = {
    name: "jil",
    age: 56,
    isStudent: true,
    address: {
        street: "any street",
        city: "any city",
        country: "AUS",
    },
};
function displayInfo(person) {
    console.log("".concat(person.name, " lives at ").concat(person === null || person === void 0 ? void 0 : person.address));
}
displayInfo(person1);
