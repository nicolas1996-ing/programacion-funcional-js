// aplanamiento por niveles 

const matriz = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
];

let newArray = [];
for (let i = 0; i < matriz.length; i++) {
  // row
  const array = matriz[i];

  for (let j = 0; j < array.length; j++) {
    // columns
    const element = matriz[i][j];
    newArray.push(element);
  }
}

const rta = matriz.flat();
console.log("flat: ", rta);
console.log("for:", newArray); // [ 1, 2, 3, 4, 5,6, 7, 8, 9]

// flat for levels
const matriz2 = [
  [1, 2, 3, [9, 8, 7, [1, 2, 3]]], // level 3
  [4, 5, 6],
  [7, 8, 9],
];
const rta2 = matriz2.flat(3);
console.log("flat for levels: ", rta2);
