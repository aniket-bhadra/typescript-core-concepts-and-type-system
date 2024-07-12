# execute ts file
whenever you write TypeScript, it will always be transpiled to JavaScript to be executable in environments like browsers or Node.js. it extends JavaScript by adding static types and other features.

tsc --init ----------->generates a tsconfig.json file with default settings. You can then modify it as needed.

tsc       -------------->This will compile all .ts files included in the tsconfig.json configuration.   compile ts file into js file

node dist/filename.js
___


# tsconfig.json file important properties meaning

- `"target": "es2016"`: The transpiled JavaScript will use ES2016 features.
- `"module": "commonjs"`: The transpiled JavaScript will use the CommonJS module system (`require` and `module.exports`), compatible with Node.js.You can also use other module systems (like "es6", "amd", etc.) by changing the "module" setting.
- `"outDir": "./dist"`: The transpiled JavaScript files will be output to the `./dist` directory.
- `"include": ["*.ts"]`: Only the TypeScript files matching the pattern *.ts in the root directory will be included in the compilation.
              `["**/*.ts"]`: This pattern will match all .ts files in the root directory and any subdirectories, ensuring they are included in the compilation.

___

#### automatic compilation to js file, whenever spot any changes in ts file
tsc fileName.ts --watch

# key pointers
In TypeScript, if a type is not manually given, TypeScript figures out the type by itself. and Ensuring that assigned values match the specified or figured-out types is very important to avoid errors in TypeScript.

#### Since TypeScript eventually compiles to JavaScript, and JavaScript is easier to write, why should we use TypeScript instead?

- **Error Detection:** TypeScript catches errors at compile time, reducing bugs in your final code.
- **Readable Code:** TypeScript’s explicit type annotations make the code easier to understand and maintain.
- **Scalability:** TypeScript’s strong typing system helps manage large codebases more effectively.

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