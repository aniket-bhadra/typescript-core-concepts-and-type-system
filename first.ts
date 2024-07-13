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
let ages: number[] = [22, 55, 66];
// ages.push(true) //shows error

//when we dealing with primitive data types or array of primitative data types, we dont need to manully give type, we let Ts do its job & we will get same benefits.
//for custom types------adds types explicty --best practice

type Person = {
  name: string;
  age: number;
  isStudent: boolean;
};

let person1: Person = {
  name: "jon",
  age: 46,
  isStudent: false,
};
let person2: Person = {
  name: "jil",
  age: 56,
  isStudent: true,
};

// let people: Person[] = [person1, person2];

//!!!!!! learned later----------> another syntax for same purpose--
let people: Array<Person> = [person1, person2];

// unions

// type UserRole = "guest" | "admin" | "user";

// let user1: UserRole = "member"; //shows error, can be assigned only values from that list.

// type Customer = {
//   name: string;
//   roll: "user" | "seller";
// };

// const customer1:Customer = {
//   name: "ari",
//   roll: "buyer" //shows error, can be assigned only values from that list.

// }

//type narrowing
// when we writting an funciton, we dont neccessarily know what datatype of the function parameter is, Ts expect us to narrow down the type & handle each usecase

// function getPizzaDetails(pizzaIdentifier: string | number) {
//   if (typeof pizzaIdentifier === "string") {
//     const selectedPizzaByName = menu.find(
//       (pizza) =>
//         pizza.name.toLocaleLowerCase() === pizzaIdentifier.toLocaleLowerCase()
//     );
//     return selectedPizzaByName;
//   } else {
//Ts assumes inside here, the type will e number so the error is shwoing---
//     const selectedPizzaById = menu.find(
//       (pizza) => pizza.id === pizzaIdentifier.toLocaleLowerCase() //error: toLocaleLowerCase() does not exist on type number
//     );

//     return selectedPizzaById;
//   }
// }

type UserRoles = "admin" | "member" | "guest";

type User = {
  username: string;
  roll: UserRoles;
};

const users: User[] = [
  { username: "jon_doe", roll: "member" },
  { username: "bob_watson", roll: "admin" },
  { username: "angle_roy", roll: "guest" },
];

//// function return types
function fetchUserDetails(username: string): User {
  const user = users.find((user) => user.username === username);
  if (!user) throw new Error(`${username} not found`);
  return user;
}
//Ts-specfic types:
//void

// In TypeScript, a function with a void return type can return undefined or have no return statement.
function addNewPizzas(pizzaObj: Pizza): void {
  menu.push(pizzaObj);
}

//any
let value: any = 5; //turns of typescript checking, if any time we want to temporarily get rid warning of Ts, then use it.but better not use it.if you have value where you dont know the type of it, use another Ts specfic type--unknown-------!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!needs to learn
value = "jjj";
value.toLowerCase();
