//-------------------------------------------------------generics
const gameScores = [14, 25, 65, 88];
const favoriteThings = [
  "raindrops on roses",
  "playing cricket",
  "cooking new dishes",
];
const students = [
  { name: "alice", age: 32 },
  { name: "robinson", age: 25 },
];
type Students = { name: string; age: number };
// function getLastItem22<TypePlaceholder>(
//   value: TypePlaceholder
// ) {
//   const newObject1: Students = {
//     name: "riya",
//     age: 27,
//   };

//     // If the first item is a student-like object, push new student
//     value.push(newObject1);

//   return value;
// }

console.log(getLastItem(gameScores));
console.log(getLastItem(favoriteThings));
console.log(getLastItem(students));
// getLastItem("arijit")
// getLastItem(25);
// getLastItem(true)

function opeartion<T>(value: T) {
  if (value === "string") {
    return value.length;
  }else if (value === "number") {
    return value+25;
  }
}

function modifyValue<T>(value: T, item:any): T {
  // Trying to reassign value to a different type (this will throw an error)
  if (typeof value === "string") {
    value = item;  // Error: Type 'number' is not assignable to type 'T'
  }
  return value;
}


function addToArray222<T>(value: T): T {
  // array.push(item);
  return value;
}
addToArray222("jon")

addToArray222( {
  id: nextPizzaId++,
  name: "corn cheese pasta pizza",
  price: 19,
  nlaj: "jo"
});
addToArray222( {
  id: nextOrderId++,
  pizza: menu[2],
  status: "ordered",
});


function resetArray<T>(arr: T[], item:any): T[] {
  // Reassigning `arr` with an empty array of the same generic type `T[]`
  arr.push(item) // No error because the new array is of the same type
  return arr;
}

const numbers = resetArray([1, 2, 3], 25);
console.log(numbers);  // Output: []
