"use strict";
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
function getLastItem(array) {
    return array[array.length - 1];
}
// console.log(getLastItem(gameScores));
console.log(getLastItem(favoriteThings));
// console.log(getLastItem(students));
