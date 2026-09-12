# TypeScript Notes

## Table of Contents

1. [Executing a TypeScript File](#executing-a-typescript-file)
2. [tsconfig.json Important Properties](#tsconfigjson-important-properties)
3. [Automatic Compilation on File Changes](#automatic-compilation-on-file-changes)
4. [Key Pointers](#key-pointers)
   - [Why Use TypeScript Over JavaScript?](#why-use-typescript-over-javascript)
   - [Purpose of TypeScript](#purpose-of-typescript)
   - [Why TypeScript Doesn't Complain About throw in a Typed Function](#why-typescript-doesnt-complain-about-throw-in-a-typed-function)
   - [Difference Between never and void](#difference-between-never-and-void)
   - [User vs Developer: Runtime Safety](#user-vs-developer-runtime-safety)
5. [Manually Giving a Type](#manually-giving-a-type)
6. [Custom Types](#custom-types)
7. [Optional Properties](#optional-properties)
8. [Function Return Types](#function-return-types)
9. [Why "use strict" is Important in JavaScript](#why-use-strict-is-important-in-javascript)
10. [Thumb Rule for When to Add Types](#thumb-rule-for-when-to-add-types)
11. [interface vs type](#interface-vs-type)
    - [Primitive Types](#1-primitive-types)
    - [Union Types](#2-union-types)
    - [Arrays](#3-arrays)
    - [Objects and Object Structures](#4-objects-and-object-structures)
    - [Extending and Merging](#5-extending-and-merging)
    - [Extending and Merging with type](#extending-and-merging-with-type)
    - [Combined Usage Example](#combined-usage-example)
    - [Conclusion](#conclusion)
12. [Utility Types](#utility-types)
    - [Partial](#1-partialtype)
    - [Required](#2-requiredtype)
    - [Readonly](#3-readonlytype)
    - [Pick](#4-picktype-keys)
    - [Omit](#5-omittype-keys)
    - [Record](#6-recordkeys-type)
    - [ReturnType](#7-returntypetype)
    - [Making Specific Properties Optional or Required](#making-specific-properties-optionalrequired)
13. [Why TypeScript Doesn't Throw on Implicit any in Return Types](#why-typescript-doesnt-throw-on-implicit-any-in-return-types)
14. [Generics](#generics)
    - [Generics vs Utility Types](#generics-vs-utility-types)
    - [extends in Generics](#extends-in-generics)
    - [Explicitly Providing Types When Calling Generic Functions](#explicitly-providing-types-when-calling-generic-functions)
15. [any vs unknown](#any-vs-unknown)
16. [Type Assertions](#type-assertions)
    - [Where Type Assertions Can Be Used](#where-type-assertions-can-be-used)
    - [When and Where to Use as](#when-and-where-to-use-as)
    - [Tricky Type Assertions](#tricky-type-assertions)
    - [Summary: When to Use as](#summary-when-to-use-as)
17. [Accessing the DOM with TypeScript vs React](#accessing-the-dom-with-typescript-vs-react)

---

## Executing a TypeScript File

TypeScript always gets transpiled to JavaScript before it can run in environments like browsers or Node.js. TypeScript extends JavaScript by adding static types and other features.

> Run these commands in a Git Bash terminal.

```bash
# Generate a tsconfig.json file with default settings
tsc --init

# Compile all .ts files included in tsconfig.json into JavaScript
tsc

# Run the compiled output
node dist/filename.js
```

---

## tsconfig.json Important Properties

- `"target": "es2016"` — The transpiled JavaScript will use ES2016 features.
- `"module": "commonjs"` — The transpiled JavaScript will use the CommonJS module system (`require` and `module.exports`), compatible with Node.js. You can also use other module systems (like `"es6"`, `"amd"`, etc.) by changing this setting.
- `"outDir": "./dist"` — The transpiled JavaScript files will be output to the `./dist` directory.
- `"include": ["*.ts"]` — Only TypeScript files matching `*.ts` in the root directory will be compiled.
- `"include": ["**/*.ts"]` — Matches all `.ts` files in the root directory and any subdirectories.

---

## Automatic Compilation on File Changes

```bash
tsc fileName.ts --watch
```

This watches the file and automatically recompiles it whenever a change is detected.

---

## Key Pointers

In TypeScript, if a type is not manually provided, TypeScript infers it automatically. Ensuring that assigned values match the specified or inferred types is essential to avoid errors.

### Why Use TypeScript Over JavaScript?

Since TypeScript eventually compiles to JavaScript, and JavaScript is easier to write, you might wonder why TypeScript is worth it:

- **Error Detection:** TypeScript catches errors at compile time, reducing bugs in your final code.
- **Readable Code:** Explicit type annotations make the code easier to understand and maintain.
- **Scalability:** TypeScript's strong typing system helps manage large codebases more effectively.

### Purpose of TypeScript

TypeScript is primarily designed to catch errors developers might make, such as incorrect variable types or method signatures. However, once compiled to JavaScript, it behaves like regular JavaScript at runtime.

TypeScript cannot prevent runtime errors caused by invalid user input after compilation. For example, if a user provides an incorrect input type (like an array instead of a string), you need to handle such cases separately in your code. From a user's perspective, whether the code was written in TypeScript or JavaScript does not matter.

TypeScript is a tool for developers to write safer and more maintainable code, but it doesn't prevent all runtime errors. Proper input validation and error handling are still necessary. Although TypeScript can warn you about potential issues during development (such as accessing properties on an undefined object), it cannot completely prevent all runtime errors because it only analyzes code based on types — it doesn't execute it.

### Why TypeScript Doesn't Complain About throw in a Typed Function

```ts
function fetchUserDetails(username: string): User {
  const user = users.find((user) => user.username === username);
  if (!user) throw new Error(`${username} not found`);
  return user;
}
```

`fetchUserDetails` is declared to return `User`, but when a user is not found, it throws an error instead of returning one. TypeScript does not complain because `throw new Error(...)` never returns — it exits the function immediately.

TypeScript implicitly infers that the function either returns `User` or never returns at all (because of `throw`). You can also explicitly write `User | never` as the return type, which improves readability but doesn't change behavior.

### Difference Between never and void

- `never` → The function never returns (e.g., infinite loop, `throw`).
- `void` → The function returns `undefined` (implicitly or explicitly).

```ts
function throwError(): never {
  throw new Error("This function never returns");
}

function logMessage(): void {
  console.log("This function returns undefined");
}
```

### User vs Developer: Runtime Safety

```ts
function getPizzaDetail(pizzaIdentifier: string | number) {
  if (typeof pizzaIdentifier === "string") {
    const selectedPizzaByName = menu.find(
      (pizza) =>
        pizza.name.toLocaleLowerCase() === pizzaIdentifier.toLocaleLowerCase()
    );
    return selectedPizzaByName;
  } else {
    const selectedPizzaById = menu.find(
      (pizza) => pizza.id === pizzaIdentifier
    );
    return selectedPizzaById;
  }
}
```

As a developer, you can only pass `string` or `number` into this function. However, once this TypeScript file is compiled to JavaScript, another developer or a user could pass in `true` or any other value — and that compiled JavaScript file provides no protection against that. TypeScript won't help at that point either.

The fix is to handle all possible scenarios explicitly:

```ts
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
      `Parameter ${pizzaIdentifier} must be a string or number`
    );
  }
}
```

This version handles all scenarios safely for both developers and end users.

---

## Manually Giving a Type

```ts
let myName: string = "Bob";
```

**Rule:** `variable: lowercaseDataType`

---

## Custom Types

Primitive types: `string`, `number`, `boolean`.

```ts
// Simple type alias
type Food = string;
let dinner: Food = "pizza";

// Useful when defining object shapes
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
  isstudent: true, // ❌ Error: 'isstudent' does not exist, should be 'isStudent'
};
```

---

## Optional Properties

> Decide carefully — optional properties reduce type safety.

```ts
type Person = {
  name: string;
  age: number;
  isStudent: boolean;
  address?: Address; // Optional property
};
```

---

## Function Return Types

```ts
function fetchUserDetails(username: string): User {
  const user = users.find((user) => user.username === username);
  if (!user) throw new Error(`${username} not found`);
  return user;
}
```

---

## Why "use strict" is Important in JavaScript

Strict mode in JavaScript enforces stricter parsing and prevents certain error-prone features:

- **Undeclared Variables:** Without strict mode, undeclared variables silently become global. With strict mode, they throw a `ReferenceError`.
- **Deleting Variables:** Without strict mode, deleting a variable does nothing. With strict mode, it throws a `SyntaxError`.
- **Duplicate Parameter Names:** Without strict mode, duplicate parameter names are allowed. With strict mode, they throw a `SyntaxError`.

Using `"use strict"` helps catch common coding mistakes early.

---

## Thumb Rule for When to Add Types

- **Function parameters and return types** — Always provide a type.
  ```ts
  function add(a: number, b: number): number { return a + b; }
  ```

- **Object property assignments** — No need to provide a type if TypeScript can infer it.
  ```ts
  const person = { name: "John", age: 30 }; // TypeScript infers { name: string, age: number }
  ```

- **Variables storing primitive types** — No need to explicitly type; TypeScript will infer it.
  ```ts
  let count = 5;       // TypeScript infers 'number'
  let isActive = true; // TypeScript infers 'boolean'
  ```

- **Custom objects or complex types** — Explicitly provide a type to ensure clarity.
  ```ts
  interface Person { name: string; age: number; }
  const john: Person = { name: "John", age: 30 };
  ```

---

## interface vs type

`interface` is used to define object structures. `type` can define unions, primitives, and arrays. You can also define arrays with `interface`, but it's generally better to use `type` for arrays. With `interface`, you can directly merge or extend other interfaces. With `type`, you can achieve this using intersection (`&`) but with slightly more verbose syntax.

**Best practice:**
- Use `type` for primitives, unions, and arrays.
- Use `interface` for object structures, as it offers extra features like declaration merging.

### 1. Primitive Types

`type` is typically used for primitive type aliases. `interface` cannot define primitive types.

```ts
type StringAlias = string;
type NumberAlias = number;
type BooleanAlias = boolean;

let name: StringAlias = "Alice";
let age: NumberAlias = 30;
```

### 2. Union Types

`type` is used for union types. `interface` does not directly support unions.

```ts
type Role = "admin" | "member" | "guest";
let userRole: Role = "admin";
```

### 3. Arrays

`type` is preferred for arrays, especially tuples or arrays of mixed types.

```ts
type NumberArray = number[];
type Tuple = [string, number];

let nums: NumberArray = [1, 2, 3];
let tuple: Tuple = ["Alice", 30];
```

You *can* use `interface` for arrays, but it's uncommon:

```ts
interface NumberArrayInterface {
  [index: number]: number;
}

let nums: NumberArrayInterface = [1, 2, 3];
```

### 4. Objects and Object Structures

`interface` is ideal for defining complex object shapes, especially when you plan to extend or implement them. `type` can also define objects, but `interface` is more intuitive and supports `extends`.

```ts
interface User {
  username: string;
  role: "admin" | "member";
}

let user: User = {
  username: "bob_watson",
  role: "admin",
};

type Product = {
  name: string;
  price: number;
};

let product: Product = {
  name: "Laptop",
  price: 1200,
};
```

### 5. Extending and Merging

`extends` and merging are not the same thing.

**extends** — One interface inherits the properties of another, creating a new interface with additional properties.

```ts
interface A {
  name: string;
}

interface B extends A {
  age: number;
}
```

**Merging** — When multiple declarations of the same interface exist, TypeScript automatically merges their properties into one.

```ts
interface User {
  username: string;
}

// This merges with the previous declaration
interface User {
  role: string;
}

const user: User = {
  username: "john",
  role: "admin",
};
```

**Summary:**
- `extends` creates a new interface by inheriting properties.
- Merging combines multiple interface declarations automatically.

### Extending and Merging with type

`type` does not support automatic merging, but you can achieve both extending and merging using intersection (`&`).

**Extending with type:**

```ts
type A = {
  name: string;
};

type B = A & {
  age: number;
};

const person: B = {
  name: "Alice",
  age: 30,
};
```

**Simulating merging with type:**

```ts
type User = {
  username: string;
};

type UserDetails = User & {
  role: string;
};

const user: UserDetails = {
  username: "john",
  role: "admin",
};
```

**Summary:**
- Extending: Use `&` (intersection) to combine types.
- Merging: Manually combine types using `&`, since `type` does not support automatic merging like `interface`.

### Combined Usage Example

```ts
type Role = "admin" | "member";  // Union type
type Product = {
  name: string;
  price: number;
};

interface User {
  username: string;
  role: Role;
}

interface AdminUser extends User {
  adminRights: string[];
}

const admin: AdminUser = {
  username: "admin_user",
  role: "admin",
  adminRights: ["manage_users", "view_reports"],
};

const product: Product = {
  name: "Laptop",
  price: 1000,
};
```

In this example:
- `type` is used for `Role` (union) and `Product` (object).
- `interface` is used for `User` and `AdminUser` (to extend another interface).

### Conclusion

- Use `interface` for **objects and object-oriented programming** where you might need to extend or merge interfaces.
- Use `type` for **primitive types, unions, arrays, and complex combinations**.

---

## Utility Types

Utility types work like functions — they take another type as a parameter and return a new type with some modifications applied.

### 1. Partial\<Type\>

Makes all properties of the given type optional and returns the new type.

```ts
interface User {
  id?: number;
  name?: string;
  age?: number;
}
```

### 2. Required\<Type\>

Makes all properties of the given type required and returns the new type.

```ts
interface User {
  id?: number;
  name?: string;
  age?: number;
}

const newUser: Required<User> = { id: 1, name: "Jane", age: 25 }; // All properties must be provided
console.log(newUser); // { id: 1, name: 'Jane', age: 25 }
```

### 3. Readonly\<Type\>

Makes all properties read-only — they cannot be reassigned after initialization.

```ts
interface User {
  id: number;
  name: string;
}

const readonlyUser: Readonly<User> = { id: 1, name: "John" };
// readonlyUser.name = "Jane"; // ❌ Error: Cannot assign to 'name' because it's read-only

console.log(readonlyUser); // { id: 1, name: 'John' }
```

### 4. Pick\<Type, Keys\>

Creates a new type by picking a subset of properties from the original type.

```ts
interface User {
  id: number;
  name: string;
  age: number;
}

const pickedUser: Pick<User, "id" | "name"> = { id: 1, name: "John" };
console.log(pickedUser); // { id: 1, name: 'John' }
```

> In `Pick` and `Omit`, the `|` symbol is used to specify multiple property keys — not to create a union type.

### 5. Omit\<Type, Keys\>

Creates a new type by omitting a subset of properties from the original type.

```ts
interface User {
  id: number;
  name: string;
  age: number;
}

const omittedUser: Omit<User, "age"> = { id: 1, name: "John" };
console.log(omittedUser); // { id: 1, name: 'John' }
```

### 6. Record\<Keys, Type\>

Takes a set of keys (usually from a union type) and creates an object where each key stores a value of the specified type. It defines an object structure where all keys share the same value type.

```ts
type Roles = "admin" | "user" | "guest";

const rolePermissions: Record<Roles, string[]> = {
  admin: ["create", "read", "update", "delete"],
  user: ["read", "update"],
  guest: ["read"],
};

console.log(rolePermissions);
```

### 7. ReturnType\<Type\>

Takes a function type and creates a new type based on its return value. When you write `type UserReturnType = ReturnType<typeof getUser>`, `UserReturnType` will be the same type as whatever `getUser` returns.

```ts
function getUser() {
  return { id: 1, name: "John" };
}

type UserReturnType = ReturnType<typeof getUser>;

const user: UserReturnType = { id: 1, name: "John" };
console.log(user); // { id: 1, name: 'John' }
```

> You can't use `getUser` directly as a type. You need `typeof getUser` to get the type of the function itself. Then `ReturnType<typeof getUser>` extracts what the function returns.

### Making Specific Properties Optional/Required

**Making a specific property optional while keeping others required:**

```ts
interface User {
  id: number;
  name: string;
  age: number;
}

// Makes 'name' optional, keeps 'id' and 'age' required
type OptionalNameUser = Partial<Pick<User, "name">> & { id: number; age: number };

const user: OptionalNameUser = { id: 1, age: 25 }; // name is now optional
```

`Partial<Pick<User, "name">>` makes `name` optional, but it only includes `name` — not `id` or `age`. By intersecting with `{ id: number; age: number }`, we ensure those properties remain required.

Alternatively:

```ts
type OptionalNameUser = Partial<Pick<User, "name">> & Omit<User, "name">;
// Keeps 'name' optional and ensures 'id' and 'age' are included and required
```

**Making a specific property required while keeping others as-is:**

```ts
interface User {
  id: number;
  name?: string;
  age?: number;
}

type RequiredNameUser = Required<Pick<User, "name">> & Omit<User, "name">;
// Now 'name' is required, but 'id' and 'age' remain as they were

const user: RequiredNameUser = { id: 1, name: "John" }; // Valid
```

---

## Why TypeScript Doesn't Throw on Implicit any in Return Types

When you give a type to a function parameter, TypeScript automatically infers the return type. If the function takes an array of strings, TypeScript assumes the return type is `string`. If the parameter is `any`, TypeScript assumes the return type is also `any`. So implicit `any` in the function return type won't throw an error — TypeScript figures out the return type from the parameter type, and since the parameter is already `any`, there's nothing to complain about.

---

## Generics

Generics are type placeholders that let you write code without specifying the exact type upfront. Whatever type is passed in becomes the type for that instance, and TypeScript ensures only that type is used going forward. If any other type is passed into that parameter, it will result in an error because the parameter has now become that specific type.

Pushing new items into a generic array is allowed, but the new item must be explicitly passed as a function parameter and must match the array's generic type. Alternatively, explicitly typed `any` can also be pushed. Reusing an existing item from the array (e.g., `array.push(array[0])`) is permitted since it already conforms to the array's type.

```ts
function addToArray<T>(array: T[], item: T): T[] {
  array.push(item); // The new item must match the type of the array's elements
  return array;
}
```

Use `typeof` checks for type-specific operations like `.length` or number addition. For simple operations that apply to all types (e.g., returning the last item), no type checks are needed.

In TypeScript, a generic variable cannot be reassigned to a new value unless the new value matches the original generic type, or it's explicitly cast to `any`.

```ts
function modifyValue<T>(value: T): T {
  value = value;  // No error — assigning to itself
  return value;
}
```

### Generics vs Utility Types

- **Generics** are type placeholders. Whatever you pass in becomes the type, and TypeScript enforces it from that point on.
- **Utility types** are built-in helpers that modify existing types and return new ones.

### extends in Generics

`extends` in generics constrains what types are allowed for a generic parameter:

- `T extends string` → Only strings allowed
- `T extends number` → Only numbers allowed
- `T extends object` → Only objects allowed
- `T extends keyof SomeType` → Ensures `T` is a valid key of `SomeType`

Without `extends`, `T` can be any type, which might cause errors if it doesn't support certain operations.

```ts
type User = {
  name: string;
  age: number;
};

function getValue<T extends keyof User>(key: T): string | number {
  const user: User = { name: "Alice", age: 25 };
  return user[key]; // Ensures key is a valid property of User
}

console.log(getValue("name")); // ✅ "Alice"
console.log(getValue("age"));  // ✅ 25
// console.log(getValue("email")); // ❌ Error: "email" is not a key of User
```

`keyof User` gives `"name" | "age"`. `T extends keyof User` ensures `T` can only be one of those keys, preventing invalid property access.

### Explicitly Providing Types When Calling Generic Functions

Example: `modifyValue<string>("Hello")`

Benefits of explicitly providing the type:

- **Type Safety** — Specifying `<string>` ensures that operations within the function only accept `string` values, catching errors at compile time.
- **Clarity** — Explicitly passing the type improves code readability, making it clear what type is expected.
- **Explicit Control** — Enforces the expected type regardless of the argument, which is useful with overloaded functions.

If you don't specify the type, TypeScript infers it from the argument provided, which is convenient but may reduce clarity in complex scenarios.

---

## any vs unknown

Both `any` and `unknown` allow assigning any type of value. However, with `unknown`, you can't access properties or methods (like `.length` or `.toString()`) without first checking the type. With `any`, you can access them directly, but this might cause runtime errors if the value isn't the expected type.

```ts
let a: any = "hello";
console.log(a.length); // ✅ No error, but unsafe

let b: unknown = "hello";
// console.log(b.length); // ❌ Error: Property 'length' does not exist on type 'unknown'
if (typeof b === "string") {
  console.log(b.length); // ✅ Works after type check
}
```

With `any`, you can access properties freely even if incorrect. With `unknown`, you must check the type first.

---

## Type Assertions

### Is Type Assertion Like Convincing TypeScript to Trust Us?

Yes, exactly. Type assertion (`as`) tells TypeScript to "trust me, I know better."

- TypeScript won't verify whether the assertion is actually correct at runtime.
- It reduces type safety because you might be wrong, leading to runtime errors.

```ts
let num = "hello" as unknown as number; // No compile error, but will break at runtime
```

### Where Type Assertions Can Be Used

✅ **Allowed assertions:**
- From any type to `any` / `unknown`
- From `any` / `unknown` to specific types
- Between compatible types (e.g., `HTMLElement` → `HTMLInputElement`)

❌ **Not allowed:**
- Direct assertion between incompatible types (`string` → `number` is not allowed directly)

```ts
let str = "123";
let num = str as number; // ❌ Error
```

**DOM example:**

```ts
let input = document.querySelector(".foo") as HTMLInputElement;
```

- If `.foo` exists, TypeScript assumes it's an `HTMLInputElement`.
- If `.foo` doesn't exist, `querySelector` returns `null`, but TypeScript won't warn you.
- This will cause a runtime error if you try `input.value` on `null`.

✅ **Better approach:**

```ts
let input = document.querySelector(".foo") as HTMLInputElement | null;
if (input) {
  console.log(input.value); // Now safe
}
```

**Narrowing generic event targets:**

```ts
const someElement = document.querySelector(".foo");
someElement?.addEventListener("blur", (e) => {
  const target = e.target as HTMLInputElement | null;
  console.log(target?.value); // 'value' now exists on HTMLInputElement
});
```

`EventTarget` is too generic to know that `value` exists. You need to narrow it to `HTMLInputElement` to access element-specific properties safely.

### When and Where to Use as

**1. When TypeScript cannot infer the correct type:**

```ts
let value: unknown = "hello";
let str: string = value as string;
```

**2. When working with DOM elements:**

```ts
let input = document.getElementById("myInput") as HTMLInputElement;
console.log(input.value);
```

**3. When narrowing types in a union:**

```ts
function getLength(val: string | number) {
  return (val as string).length; // Risky — breaks at runtime if val is a number
}
```

This can break at runtime if you pass a number. `as string` forces TypeScript to treat a number as a string even though it isn't. It's always safer to use type checks:

```ts
function getLength(val: string | number) {
  if (typeof val === "string") {
    return val.length; // ✅ Safe
  } else {
    return val.toString().length; // ✅ Convert number to string safely
  }
}
```

**4. When handling generics where TypeScript is unsure:**

```ts
function addToArray<T>(array: T[], item: T): T[] {
  array.push("hello" as T); // Forces TypeScript to accept this
  return array;
}
```

`"hello"` is always a string, but `T` might be `number`. If `T` is `number`, then `"hello" as T` forces a string into a number array, breaking type safety. Always prefer type checks over forcing TypeScript to trust you.

**5. When working with API responses:**

```ts
let data = fetch("/api").then((res) => res.json() as { name: string; age: number });
```

⚠️ **Caution:** `as` does not convert types. It only tells TypeScript to treat the value differently. Wrong assertions can cause runtime errors if the assumption is incorrect.

### Tricky Type Assertions

**Standard approach — no assertion needed:**

```ts
function addToArray<T>(array: T[], item: T): T[] {
  array.push(item);
  return array;
}

addToArray<number>([1, 2, 3], 4); // ✅ No type assertion needed
```

**When the item parameter is typed as unknown:**

```ts
function addToArray<T>(array: T[], item: unknown): T[] {
  array.push(item as T);
  return array;
}

const numbers = addToArray<number>([1, 2, 3], "4" as unknown as number);
```

Why the double assertion (`as unknown as number`)?

- `"4"` is a string, and TypeScript does not allow a direct `string → number` assertion.
- You must first assert to `unknown`, then to `number`.
- `unknown` tells TypeScript "we don't know what this is", and then `as number` tells it to treat it as a number from that point on.

### Summary: When to Use as

✅ Use `as` when:
- TypeScript doesn't infer the correct type
- Working with DOM elements
- Narrowing union types (`unknown` / `any`)
- Handling generic types
- Working with API responses

> "If the enforced type is not actually what's returned, it will break at runtime. Forcing TypeScript to trust you and relying entirely on type assertions can drastically reduce type safety. In such situations, use type checks (`typeof`) instead of blindly asserting types."

⚠️ `as` does not change the actual value. It only changes how TypeScript treats the type.

**Example with generics:**

```ts
function processValue<T>(value: T) {
  const strValue = value as string;
  console.log(strValue.toUpperCase()); // Safe only if T is actually a string
}

processValue("hello"); // ✅ Output: "HELLO"
```

---

## Accessing the DOM with TypeScript vs React TypeScript

**In general TypeScript, when manipulating the DOM, you work with specific HTML element types like `HTMLInputElement` or `HTMLDivElement`. Methods such as `document.getElementById()` return a general `HTMLElement | null`, so if you need element-specific properties like `value`, you need to narrow the type to the specific element type, often using a type assertion (`as`), because the general `HTMLElement` type does not guarantee that it has a `value` property. So, TypeScript will throw a compile-time error if you try to directly access `value` on an `HTMLElement` without narrowing or asserting it to a more specific type.**

```tsx
const input = document.getElementById("email") as HTMLInputElement | null;

if (input) {
  console.log(input.value);
}
```

Here, **the assertion tells TypeScript that the element is specifically an `HTMLInputElement`, while `| null` preserves the possibility that the element might not exist.**

**In React with TypeScript, you use `useRef` to get a reference to a DOM element and specify the element type through the generic**:

```tsx
const inputRef = useRef<HTMLInputElement>(null);

inputRef.current?.blur(); // Access the element safely
```

Here, **`useRef<HTMLInputElement>` tells TypeScript that the ref will point to an `HTMLInputElement`. Since the ref initially contains `null`, `current` can be `HTMLInputElement | null`, so `?.` safely accesses the element.**

For event handlers in React, you can use React's built-in event types:

```tsx
(e: React.FocusEvent<HTMLInputElement>)
(e: React.FormEvent)
```

These types tell TypeScript what kind of React event you're working with, so you get the correct types for properties and methods available on that event.

### Event types in normal DOM + TypeScript

In standard TypeScript, when attaching DOM event listeners, TypeScript can often **infer the event type** based on the specific element and event:

```tsx
input.addEventListener("focus", (e) => {
  // e is automatically inferred as FocusEvent
});
```

So we usually don't need to manually write the event object's type.

However, `e` and `e.target` have different types:

```tsx
input.addEventListener("focus", (e) => {
  // e → FocusEvent

  // e.target → EventTarget | null
});
```

Even though TypeScript knows that `e` is a `FocusEvent`, it does not automatically know that `e.target` is specifically an `HTMLInputElement`.

So if we want to access an input-specific property through `e.target`, we may need a type assertion:

```tsx
input.addEventListener("focus", (e) => {
  const target = e.target as HTMLInputElement;

  console.log(target.value);
});
```

So:

```
e               → FocusEvent
e.target        → EventTarget | null
e.target as ... → HTMLInputElement
```

The important thing here is that the assertion used for `input` and the assertion used for `e.target` are about **two different values**.

```tsx
const input = document.getElementById("email") as HTMLInputElement | null;
```

Here, we assert `input` because `getElementById()` gives us `HTMLElement | null`.

Later:

```tsx
const target = e.target as HTMLInputElement;
```

Here, we assert `e.target` because `e.target` has its own type, `EventTarget | null`. TypeScript does **not** automatically connect `e.target` with the `input` variable just because the event listener was attached to that input.

If we already have the `input` reference, we can simply use it instead:

```tsx
input.addEventListener("input", () => {
  console.log(input.value);
});
```

There is no need to use `e.target` at all in that case.

### React event types

In React, React provides its own event types, so we can directly use types such as:

```tsx
function handleFocus(e: React.FocusEvent<HTMLInputElement>) {
  console.log(e.currentTarget.value);
}
```

Here:

- `React.FocusEvent` → React's type for a focus event.
- `<HTMLInputElement>` → tells TypeScript **which element the event is associated with**.

This gives TypeScript the appropriate type information for the event and its `currentTarget`, so we don't need to manually assert `currentTarget` as `HTMLInputElement`.

One important point: when we mean **"the element this event handler is attached to"**, `currentTarget` is generally better than `target`.

```tsx
function handleFocus(e: React.FocusEvent<HTMLInputElement>) {
  console.log(e.currentTarget.value);
}
```

`currentTarget` refers to the element whose event handler is currently running, while `target` refers to the element that originally triggered the event.

React's event types provide TypeScript type information for React's event system; they do **not** mean React is performing type assertions at runtime.

### Main difference

**DOM:**

```tsx
input.addEventListener("focus", (e) => {
  // e is inferred automatically as FocusEvent
});
```

**React:**

```tsx
function handleFocus(e: React.FocusEvent<HTMLInputElement>) {
  // We explicitly specify the React event type
  // and the element type.
}
```

So the basic idea is:

> **DOM event listeners usually rely on TypeScript's inference, while React event-handler functions commonly specify the React event type explicitly.**
> 

# summary:

## React vs DOM Event Types

### React

```jsx
e: React.FocusEvent<HTMLInputElement>
```

This tells TypeScript the event object type + which element the event is associated with. That is why later, when we access `e.target` or `e.currentTarget` in React, we generally don't need to specify their type separately, because `React.FocusEvent<HTMLInputElement>` already provides TypeScript with the information about the event type and the element it is associated with.

### DOM + TypeScript

But in DOM + TypeScript, the event object type is inferred by TypeScript based on the event type that the listener is listening for:

```tsx
input.addEventListener("focus", (e) => {
  // e → FocusEvent
});
```

However, `e.target` and `e.currentTarget` have their own types. In the DOM, `e.target` is generally typed as `EventTarget | null`, so TypeScript does not know that the target is specifically an `HTMLInputElement` or `HTMLDivElement`.

Therefore, if we want to access an input-specific property like `value` through `e.target`, we may need to assert it:

```tsx
const target = e.target as HTMLInputElement;

console.log(target.value);
```

The same idea applies when accessing `e.currentTarget` if its type is not already specific enough. We assert it as `HTMLInputElement` so TypeScript knows that it has the `value` property.

Without that assertion, TypeScript can raise a compile-time error because `EventTarget` does not guarantee that it has a `value` property.