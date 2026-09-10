const userName: string = "robin";

type usernames = string;

let role: [string, number];
role = ["admin", 88];

// a tuple type in TypeScript is a fixed-length array where each element has a specific type.
//In TS, when we're dealing with primitive data types or arrays of primitive data types, we can directly use string, number, ... no need to define custom types.
type pos = [number, string];
const org: pos = [22, "hi"];

//typing array

const id: number[] = [22, 33, 55, 66, 88, 88];
// id.push(true);

//mixed type array
const names2: (string | number)[] = [55, "hello"];

const names3: (number | boolean)[] = [true, 55, 4];

type student = {
  id: number;
  name: string;
};

const allStudents: student[] = [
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

type friend = {
  name: string;
  age: number;
  trust: boolean;
};

const riya: friend = {
  name: "riya",
  age: 27,
  trust: true,
  //   isStudent: false,
};

type schoolFriend = {
  name: string;
  age: number;
  address?: Address;
};

type Address = {
  pin: number;
  location: string;
};

const rohit: schoolFriend = {
  name: "rohit",
  age: 32,
  address: {
    location: "slg",
    pin: 2475,
  },
};

const virat: schoolFriend = {
  name: "virat",
  age: 37,
};

type userRoles = "admin" | "user" | "guest";

const user1: userRoles = "admin";

// const allSchoolFriends: schoolFriend[] = [];

interface testUser {
  name: string;
}

// const pant: testUser = {
//   name: "pant", // error id is missing
// };

interface testUser {
  id: number;
}

interface admin {
  id: number;
  name: string;
  age: number;
}

const user105: Partial<admin> = {
  name: "robin",
};

const user106: admin = {
  name: "rio",
  id: 22,
  age: 55,
};

const user55: Readonly<admin> = {
  name: "harry",
  id: 66,
  age: 22,
};

user105.name = "something new";

// console.log(user105)

// user55.name = "something new";  -> error
// user55.id = 7;                   ->error

const user99: Pick<admin, "id" | "age"> = {
  age: 55,
  id: 22,
  // name:"dd" -> error
};

type optional = Partial<Pick<admin, "name">> & {
  age: number;
  exist: boolean;
};

const user112: optional = {
  age: 22,
  exist: false,
};

type nested = Readonly<Pick<admin, "id">> & Omit<admin, "id">;

const user01: nested = {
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

function products<T>(values: T): T {
  // const a = values[0];
  // const c = values.length;
  // const d= a+c
  const a = values;
  return values;
}

const list = ["hello", "hi", "robin"];

const list2 = [22, 55, 66];
// products(list);

// products(list2)

products("hello");

interface cricketer {
  name: string;
  role: string;
  age: number;
}

function getInfo<T extends keyof cricketer>(key: T): string | number {
  const pl1: cricketer = {
    name: "surya",
    role: "batter",
    age: 35,
  };
  return pl1[key];
}

console.log(getInfo("age"));

interface newUser {
  name: string;
  age: number;
}

const user256: Partial<newUser> = {};

function getValue<T>(value: unknown): T {
  return value as T;
}

interface User {
  name: string;
  age: number;
}

const cache: Record<string, unknown> = {
  user: { name: "rohit", age: 35 },
  token: "abc123",
};

function getFromCache<T>(key: string): T {
  return cache[key] as T;
}

const user = getFromCache<User>("user"); // User
const token = getFromCache<string>("token"); // string

// getFromCache<User>("user") — here <User> is not the type for the argument we pass. This type tells the generic that this function's generic type is User. Now, if that generic is used in a parameter, then that dictates the parameter type (and the argument must match it). If the generic is not in the parameter and only in the return, then it dictates the return type. In short, this <User> or <string> syntax while calling a function dictates that function's generic type, not the argument.
