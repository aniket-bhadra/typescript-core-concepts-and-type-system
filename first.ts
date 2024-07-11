// manaully giving type
let myName: string = "Bob";

//custom types
type Food = string;
let dinner: Food = "pizza";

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
//   isStudent: true,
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
type Address = {
  street: string;
  city: string;
  country: string;
};

type Person = {
  name: string;
  age: number;
  isStudent: boolean;
  address: Address;
};

let person1: Person = {
  name: "jon",
  age: 46,
  isStudent: false,
  address: {
    street: "any street",
    city: "any city",
    country: "AUS",
  },
};
let person2: Person = {
  name: "jil",
  age: 56,
  isStudent: true,
  address: {
    street: "any street",
    city: "any city",
    country: "AUS",
  },
};
