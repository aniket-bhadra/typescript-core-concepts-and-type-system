// manaully giving type
let myName: string = "Bob";

//custom types
type Food = string;
let dinner: Food = "pizza";

//tuple type
//contains fixed amount value & types that defined during declaration
let roles: [number, string];
roles = [25, "jon"];
//we can define types with type keyword, interface and this way directly as well
type my = [number, string];
let newA: my = [2, "s"];

// a tuple type in TypeScript is a fixed-length array where each element has a specific type.

type MyTuple = [number, string];  
let newA1: MyTuple = [2, "s"]; // ✅ Valid  
let newB1: MyTuple = ["s", 2]; // ❌ Error (wrong order)  

// Unlike regular arrays, tuples enforce both type and order of elements.


// function testing(): never {
//   console.log("Ss");
// }

let gammer: unknown = "something";

// helpful when creating objects

type Person12 = {
  name: string;
  age: number;
  isStudent: boolean;
};

// let person1111 = {
//   name: "jon",
//   age: 46,
//   isStudent: false,
// };
// let person2: Person12 = {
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
type Address = {
  street: string;
  city: string;
  country: string;
};

type Person23 = {
  name: string;
  age: number;
  isStudent: boolean;
  address?: Address; //optional property
};

let person11: Person23 = {
  name: "jon",
  age: 46,
  isStudent: false,
};
let person21: Person23 = {
  name: "jil",
  age: 56,
  isStudent: true,
  address: {
    street: "any street",
    city: "any city",
    country: "AUS",
  },
};

//!!!!!!!!!!!!!!!!!!! optional properites inside an function parameter needs to learn
function displayInfo(person: Person23) {
  console.log(`${person.name} lives at ${person.address?.street}`);
}

// displayInfo(person1);

//typing arrays
// let ages: number[] = [22, 55, 66];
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
//   role: "user" | "seller";
// };

// const customer1:Customer = {
//   name: "ari",
//   role: "buyer" //shows error, can be assigned only values from that list.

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
//     const selectedPizzaById = menu.find(
//       (pizza) => pizza.id === pizzaIdentifier
//     );

//     return selectedPizzaById;
//   }
// }

type UserRoles = "admin" | "member" | "guest";

type User = {
  username: string;
  role: UserRoles;
};

const users: User[] = [
  { username: "jon_doe", role: "member" },
  { username: "bob_watson", role: "admin" },
  { username: "angle_roy", role: "guest" },
];

//// function return types
function fetchUserDetails(username: string): User {
  const user = users.find((user) => user.username === username);
  if (!user) throw new Error(`${username} not found`);
  return user;
}
//Ts-specfic types:
//void

// Pizza type definition
type Pizza = {
  id: number;
  name: string;
};

const menu: Pizza[] = [];

// In TypeScript, a function with a void return type can return undefined or have no return statement.
function addNewPizzas(pizzaObj: Pizza): void {
  menu.push(pizzaObj);
}

//any
let value: any = 5;
value = "jjj";
value.toLowerCase();

// interface vs types

type Product = {
  id: number;
  name: string;
};

const choclate: Product = {
  id: 1,
  name: "hungers",
};

console.log(choclate);

type User222 = Product & {
  hobby: string;
};

const user101: User222 = {
  name: "sri",
  id: 25,
  hobby: "singging",
};
// --------------------------------------------
interface Product2 {
  id: number;
  name: string;
}

interface Product2 {
  price: number;
}

type User2 = {
  id: number;
  username: string;
  role: "member" | "contributer" | "Admin";
};

type Updated = Partial<User2>;

let nextUserId = 1;

const users2: User2[] = [
  { id: nextUserId++, username: "jon_doe", role: "member" },
  { id: nextUserId++, username: "jane_smith", role: "Admin" },
  { id: nextUserId++, username: "alex_roy", role: "contributer" },
  { id: nextUserId++, username: "charlie_watson", role: "member" },
];

function updateUsers(id: number, updates: Updated) {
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

function addNewUser(newUser: Omit<User2, "id">): User2 {
  const user102: User2 = {
    id: nextUserId++,
    ...newUser,
  };

  users2.push(user102);
  return user102;
}

addNewUser({
  username: "joe_roy",
  role: "member",
});

console.log(users2);