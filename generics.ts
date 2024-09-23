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
function getLastItem<TypePlaceholder extends Students[]>(value: TypePlaceholder) {
  const newObject1 :Students={
    name: "riya",
    age: 27
  }
 
  if (typeof value[0] === "object" && "name" in value[0] && "age" in value[0]) {
    // If the first item is a student-like object, push new student
    value.push(newObject1 as TypePlaceholder[number]);
  }


  return value;
}

// console.log(getLastItem(gameScores));
// console.log(getLastItem(favoriteThings));
// console.log(getLastItem(students));
// getLastItem("arijit")
// getLastItem(25);
// getLastItem(true)



// 