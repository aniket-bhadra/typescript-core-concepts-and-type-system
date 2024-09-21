type Person11 = {
  name: string;
  age: number;
  isStudent: boolean;
};

let people11: Person11[] = [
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
// const result = value22.toLowerCase();
// console.log(result);

type User201 = {
  id: number;
  username: string;
  role: "member" | "contributer" | "Admin";
};

function returnUser(user: Omit<User201, "id" | "username">): User201 {
  const newUser201 = {
    id:1,
    username: "rohit",
    ...user
  }
  // user.id=1;
  return newUser201;
}

returnUser({
  // username: "rohit",
  role: "Admin",
});
