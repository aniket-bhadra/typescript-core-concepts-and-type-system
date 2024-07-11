### execute ts file
tsc fileName.ts---> compile ts file into js file

then run the js file as we do--
node fileName.js

#### automatic compilation to js file, whenever spot any changes in ts file
tsc fileName.ts --watch

### key pointers
ts is superset of js, so any code in js is legimate in ts too.

### manaully giving type
let myName:string = "Bob";
    varible:lowercase datatype

### custom types
primative types--string,number,boolean

//custom types
type Food = string;
let dinner: Food = "pizza";

// helpful when creating objects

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
  isstudent: true, //shows error
};


### optinal property
decide carefully,since it reduces type safety

type Person = {
  name: string;
  age: number;
  isStudent: boolean;
  address?: Address; //optional property
};