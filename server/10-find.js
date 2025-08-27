// retorna un objeto
// retorna un solo elemento y el primero que coincida
// si no encuentra ninguno retorna undefined

const numbers = [1, 2, 3, 4, 5, 30];
let rta = undefined;

for (let index = 0; index < numbers.length; index++) {
  const element = numbers[index];

  if (element === 30) {
    rta = element;
    break;
  }
}

const rta2 = numbers.find((n) => n === 30);

console.log("for: ", rta);
console.log("find: ", rta2);

const products = [
  {
    name: "Pizza",
    price: 12,
    id: "🍕",
  },
  {
    name: "Burger",
    price: 23,
    id: "🍔",
  },
  {
    name: "Hot dog",
    price: 34,
    id: "🌭",
  },
  {
    name: "Hot cakes",
    price: 355,
    id: "🥞",
  },
];

const rta3 = products.find(product => product.id === "🥞");
const rta4 = products.findIndex(product => product.id === "🥞"); // si no encuentra elemento retorna (-1)
console.log('find: ', rta3);
console.log('findindex: ', rta4); 