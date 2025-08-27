// const letters = ["a", "b", "c"];

// for
console.log("for");
const newArr = [];
for (let index = 0; index < letters.length; index++) {
  const element = letters[index];
  newArr.push(element + "++"); // new array with transformation
}
console.log("old array: ", letters);
console.log("new array: ", newArr);

// map
console.log("map");
// const newArrayMap = letters.map(letter => letter+'++'); // return array with data transformation
const letters = ["a", "b", "c"];
const newArrayMap = letters.map((letter) => {
  return `${letter}++`;
});
console.log(letters);
console.log(newArrayMap);

const persons = [
  {
    firstName: "maria paula",
    lastName: "cañarte",
  },
  {
    firstName: "gabriela",
    lastName: "morales",
  },
  {
    firstName: "emmanuel",
    lastName: "rodas",
  },
];

/*
[
  "maria paula cañarte",
  "gabriela morales",
  "emmanuel rodas",
];
*/

const completeNames = persons.map((person) => {
  return `${person.firstName} ${person.lastName}`;
});
console.log(completeNames);

// filter
const filterFx = (number) => {
  return number > 10;
};
// const results = [1, 2, 3, 10, 20, 30].filter(filterFx);

// const numberArr = [1, 2, 3, 10, 20, 30];
const resultsArr = numberArr.filter((number) => {
  return number > 10;
});

// find
const numberArr = [1, 2, 3, 10, 20, 30];
const findResult = numberArr.find((number) => number > 100);
console.log(findResult);

// every
// some
