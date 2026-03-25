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
//   value: TypePlaceholder[]
// ) {
//   const newObject1: Students = {
//     name: "riya",
//     age: 27,
//   };

//   // If it's an array of Students, push new student
//   // value.push(newObject1);

//   return value;
// }

// console.log(getLastItem(gameScores));
// console.log(getLastItem(favoriteThings));
// console.log(getLastItem(students));
// getLastItem("arijit")
// getLastItem(25);
// getLastItem(true)

// function opeartion<T>(value: T) {
//   if (typeof value === "string") {
//     return value.length;
//   } else if (typeof value === "number") {
//     return value + 25;
//   }
// }

function modifyValue<T>(value: T, item: T): T {
  // safe: item must be same type as T
  if (typeof value === "string") {
    value = item;
  }
  return value;
}

function addToArray222<T>(value: T): T {
  return value;
}

addToArray222("jon");

addToArray222({
  id: nextPizzaId++,
  name: "corn cheese pasta pizza",
  price: 19,
  nlaj: "jo",
});

addToArray222({
  id: nextOrderId++,
  pizza: menu[2],
  status: "ordered",
});

function resetArray<T>(arr: T[], item: T): T[] {
  arr.push(item);
  return arr;
}

const numbers = resetArray([1, 2, 3], 25);
console.log(numbers); // Output: [1, 2, 3, 25]