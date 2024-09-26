# execute ts file
whenever you write TypeScript, it will always be transpiled to JavaScript to be executable in environments like browsers or Node.js. it extends JavaScript by adding static types and other features.

(run the commands in git bash terminal)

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

#### purpose
TypeScript is primarily designed to catch errors developers might make, such as incorrect variable types or method signatures. However, once compiled to JavaScript, it behaves like regular JavaScript at runtime. TypeScript cannot prevent runtime errors caused by invalid user input after compilation. For example, if a user provides an incorrect input type (like an array instead of a string), you need to handle such cases separately in your code. From a user's perspective, whether the code was written in TypeScript or JavaScript does not matter. 
TypeScript is a tool for developers to write safer and more maintainable code, but it doesn't prevent all runtime errors. Proper input validation and error handling are still necessary. Although TypeScript can warn you about potential issues during development, such as accessing properties on an undefined object, it cannot completely prevent all runtime errors because it doesn't execute the code; it only analyzes it based on types.

#### user vs developer

function getPizzaDetail(pizzaIdentifier: string | number) {
  if (typeof pizzaIdentifier === "string") {
    const selectedPizzaByName = menu.find(
      (pizza) =>
        pizza.name.toLocaleLowerCase() === pizzaIdentifier.toLocaleLowerCase()
    );
    return selectedPizzaByName;
  } else  {
    const selectedPizzaById = menu.find(
      (pizza) => pizza.id === pizzaIdentifier
    );

    return selectedPizzaById;
  } 
}

so in this function call as developer i can only give string/number, but when this ts file compile to js, then if an user/ other developer gives an true as an input in that js file,that js file will not give this kind of protection, and Ts will also not help there, so we have to handle that separtly---

function getPizzaDetail(pizzaIdentifier: string | number) {
  if (typeof pizzaIdentifier === "string") {
    const selectedPizzaByName = menu.find(
      (pizza) =>
        pizza.name.toLocaleLowerCase() === pizzaIdentifier.toLocaleLowerCase()
    );
    return selectedPizzaByName;
  } else if (typeof pizzaIdentifier === "number") {
    const selectedPizzaById = menu.find(
      (pizza) => pizza.id === pizzaIdentifier
    );

    return selectedPizzaById;
  } else {
    throw new TypeError(
      `parameter ${pizzaIdentifier} must be string or number`
    );
  }
}

now this function solved all types of scenarios, for developer/ user both. 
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

#### function return types
function fetchUserDetails(username: string): User {
  const user = users.find((user) => user.username === username);
  if (!user) throw new Error(`${username} not found`);
  return user;
}

### why ` "use strict"; ` is imporant in js?
Strict mode in JavaScript enforces stricter parsing and prevents the usage of certain JavaScript features that are considered error-prone like-- 

- Undeclared Variables: Without strict mode, undeclared variables become global. With strict mode, they cause a ReferenceError.
- Deleting Variables: Without strict mode, deleting a variable does nothing. With strict mode, it causes a SyntaxError.

- Duplicate Parameter Names: Without strict mode, duplicate parameter names are allowed. With strict mode, they cause a SyntaxError.

- Using "use strict"; helps catch common coding mistakes

### thumb rule for deciding when to add types in TypeScript!

- For **function parameters** and **return types**, **always provide** a type.
- For **object property assignments**, **you don’t need** to provide a type if TypeScript can infer it.
- For **variables storing primitive types** (like `number`, `string`, `boolean`), TypeScript's **implicit typing** will figure it out, so **no need** to explicitly type them.
- For **custom objects or complex types**, **explicitly provide** a type to ensure clarity.

### interface vs type

Basically, **interface** is used to define object structures, while **type** can define unions, primitives, and arrays. We can also define arrays with **interface**, but it's generally better to use **type** for arrays. In **interface**, we can directly merge or extend other interfaces, while in **type**, we can achieve this with more complex syntax. So, it's best to use **type** for primitives, unions, and arrays, and **interface** for object structures, as it offers some extra features.


### Utility types 
like a function, they take other types in as a parameter & return a new type with some changes made to it. 
ex- Partial<Type>
  this modifies the type you pass in & turns all the properties into optional properties & retuns the new type.

  Here are a few more--

1. **Required<Type>**  
   This modifies the type you pass in and makes all the properties required and returns the new type.
  ```ts
  interface User {
  id?: number;
  name?: string;
  age?: number;
}

const newUser: Required<User> = { id: 1, name: 'Jane', age: 25 };  // All properties must be provided

console.log(newUser);  // Output: { id: 1, name: 'Jane', age: 25 }

2. **Readonly<Type>**  
   This modifies the type you pass in and turns all the properties into read-only properties, meaning they cannot be reassigned after initialization, and returns the new type.

```typescript
interface User {
  id: number;
  name: string;
}

const readonlyUser: Readonly<User> = { id: 1, name: 'John' };
// readonlyUser.name = 'Jane';  // Error: Cannot assign to 'name' because it's a read-only property

console.log(readonlyUser);  // Output: { id: 1, name: 'John' }
```

3. **Pick<Type, Keys>**  
   This creates a new type by picking a subset of properties (specified by `Keys`) from the original type you pass in and returns the new type.
```typescript
interface User {
  id: number;
  name: string;
  age: number;
}

const pickedUser: Pick<User, 'id' | 'name'> = { id: 1, name: 'John' };  // Only 'id' and 'name' are included

console.log(pickedUser);  // Output: { id: 1, name: 'John' }
```


4. **Omit<Type, Keys>**  
   This creates a new type by omitting a subset of properties (specified by `Keys`) from the original type you pass in and returns the new type.


   ```typescript
  interface User {
  id: number;
  name: string;
  age: number;
}

const omittedUser: Omit<User, 'age'> = { id: 1, name: 'John' };  // 'age' is omitted

console.log(omittedUser);  // Output: { id: 1, name: 'John' }
```


5. **Record<Keys, Type>**  
   
Record<Keys, Type> takes a set of keys (usually from a union type) and creates an object where each key can store a value of the specified type. So, it defines an object structure with the same keys, and the values for those keys are all of the type you specified.

```typescript
  type Roles = 'admin' | 'user' | 'guest';

  const rolePermissions: Record<Roles, string[]> = {
  admin: ['create', 'read', 'update', 'delete'],
  user: ['read', 'update'],
  guest: ['read']
};

  console.log(rolePermissions);  
// Output: { admin: ['create', 'read', 'update', 'delete'], user: ['read', 'update'], guest: ['read'] }
```


6. **ReturnType<Type>**  
   `ReturnType<Type>` takes the return value of a specified function and creates a new type based on that. So, when you write `type UserReturnType = ReturnType<typeof getUser>;`, it means that `UserReturnType` will be the same type as whatever `getUser` returns. You can then use `UserReturnType` to define other variables that match that returned type.

```typescript
function getUser() {
  return { id: 1, name: 'John' };
}

type UserReturnType = ReturnType<typeof getUser>;

const user: UserReturnType = { id: 1, name: 'John' };

console.log(user);  // Output: { id: 1, name: 'John' }
```


#### Make specific properties optional/required
interface User {
  id: number;
  name: string;
  age: number;
}

// Make 'name' optional, keep 'id' and 'age' required
type OptionalNameUser = Partial<Pick<User, 'name'>> & { id: number; age: number };

const user: OptionalNameUser = { id: 1, age: 25 };  // name is now optional

Why you need the other properties (id, age):
Partial<Pick<User, 'name'>> makes name optional, but it only includes name, not id or age. By adding { id: number; age: number }, we ensure the rest of the properties stay required. Without this, OptionalNameUser would only include name and ignore id and age.

Alternatively,
type OptionalNameUser = Partial<Pick<User, 'name'>> & Omit<User, 'name'>;
// This keeps 'name' optional and ensures 'id' and 'age' are included and required.

similary to make specific property requied--
interface User {
  id: number;
  name?: string;
  age?: number;
}

type RequiredNameUser = Required<Pick<User, 'name'>> & Omit<User, 'name'>;
// Now 'name' is required, but 'id' and 'age' remain as they were

const user: RequiredNameUser = { id: 1, name: 'John' };  // Valid, name is required now


### TypeScript throw an error for implicit any, but not for implicit any in the function's return type why?

When you give a type to the function parameter TypeScript automatically figures out the return type. If the function takes an array of strings, TypeScript assumes the return type is `string`. If the function parameter is a normal string, then the return type is also `string`. If the function parameter is `any`, then TypeScript assumes the return type is also `any`. So this time, implicit `any` in the function return type will not throw an error, since TypeScript figures out the return type from the parameter type, and the parameter type is already `any`. That’s why there is no error.


### generics, generics vs Utiltiy type
Generics are type placeholders that allow you to write code without specifying the exact type every time. Whatever type is passed into the generic becomes the type for that instance, and TypeScript ensures that only that type is used from then on. If any other type is passed into that parameter, it will result in an error because the parameter has now become that specific type.  
Utility types, on the other hand, are built-in helpers that modify existing types and return new types. Generics act as placeholders, and whatever you pass becomes the type, while utility types transform existing ones.

 Pushing new items in generics is allowed, but the new item must be explicitly passed as a function parameter and must match the array's generic type. Alternatively, explicitly typed `any` can also be pushed. Reusing an existing item from the array (e.g., `array.push(array[0]);`) is permitted since it already conforms to the array's type.

 function addToArray<T>(array: T[], item: T): T[] {
  array.push(item);  // The new item must be of the same type as the array's elements
  return array;
}

Use if checks for Type-Specific operations like .length or number addition. For simple operations that apply to all types (e.g., returning the last item), no type checks are needed.


In TypeScript, a generic variable cannot be reassigned to a new value unless the new value matches the original generic type, or it’s explicitly cast to any.

function modifyValue<T>(value: T): T {
  // Reassigning with the same generic type `T`
  value = value;  // No error because we are assigning it to itself
  value = [];  // No error because the new array is of the same type
  return value;
}



### **`modifyValue<string>("Hello")`: Benefits of Explicitly Providing Types When Calling Generic Functions**

- **Type Safety**: Specifying `<string>` ensures that operations within the function only accept `string` values, catching errors at compile time.
- **Clarity**: Explicitly passing the type improves code readability, making it clear what type is expected for better maintainability.
- **Explicit Control**: By providing the type, you enforce the expected type regardless of the argument, useful in cases with overloaded functions.


If you don’t specify the type, TypeScript infers it from the provided argument, which can be convenient but may reduce clarity in complex scenarios. Therefore, explicitly putting the type in a generic function call increases readability, enhances type safety, and provides explicit control over the expected type.


### any vs unknown
Both `any` and `unknown` allow assigning any type of value after the first assignment. However, with `unknown`, you can't access properties or methods (like `.length` or `.toString()`) without first checking the type. With `any`, you can access them directly, but it might cause runtime errors if the value isn't the expected type.

### Type assertion
- We can assert with `as`:
  - Between all types to `any`/`unknown`.
  - From `any`/`unknown` to all types.
  - However, asserting from `string` to `number` is not allowed.
- If a method can return multiple types (e.g., `HTMLInputElement | null`):
  - We can assert one type to inform TypeScript about the expected return value, such as `document.querySelector(".foo") as HTMLInputElement`.
- Type assertions can also be used to narrow generic types to specific types.

//  - From `any`/`unknown` to all types.
let names:any = "jon"
console.log((names as any).length)

// - Between all types to `any`/`unknown`.
let age:number=25;
console.log((age as any).length)

//Type assertions can also be used to narrow generic types to specific types.
const someElement = document.querySelector(".foo");
someElement?.addEventListener("blur", (e) => {

  const target = e.target as HTMLInputElement | null;
  console.log(target?.value);  // Now 'value' exists on HTMLInputElement
});

EventTarget is too generic to know that value exists.

To fix this, you need to narrow the type of e.target to a more specific type, such as HTMLInputElement, which does have a value property.

//for nomral Ts--
function processValue<T>(value: T) {
  // Using a type assertion to treat 'value' as a string
  const strValue = value as string;  
  console.log(strValue.toUpperCase()); // Now it's safe to call string methods
}

// Using the function with a string
processValue("hello"); // Output: "HELLO"


### accessing DOM with Ts vs react
In general TypeScript, when manipulating the DOM, you can assign a variable the type of an HTML element (like `HTMLInputElement` or `HTMLDivElement`) along with `null` if the element isn’t found. To access properties like `value` from an element, you may need to use type assertions (using `as`) to ensure TypeScript knows the specific type.


In React with TypeScript, you can use `useRef` to get a reference to a DOM element easily. For example, you can create a reference with `const inputRef = useRef<HTMLInputElement>(null);` and access the element with `inputRef.current`. You can call methods like `inputRef.current?.blur()` directly without extra type checks.

For event handlers in React, you simply define the event type, like `(e: React.FocusEvent<HTMLInputElement>)` or `(e: React.FormEvent)`, and you can directly access properties like `e.target.value` or use `e.preventDefault()`. React automatically manages the target property for you, making it easier than manually accessing the DOM elements in standard TypeScript. In standard TypeScript, when attaching event listeners, you need to use assertions to narrow down the general type of the event to the specific type of element, allowing you to safely access properties like `e.target.value`.
