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

const myProducts = []; 
console.log('-'.repeat(10));
const productIndex = products.findIndex(p => p.id === "🍕");

if(productIndex != -1){
    // metodos mutables: modificando arrays originales 
    myProducts.push(products[productIndex]);
    products.splice(productIndex, 1); // delete one products
}
console.log(myProducts);
console.log(products);


// updates 
const products2 = [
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

const update = {
    id: "🥞",
    changes: {
        price: 200, 
        description: 'delicious'
    }
}

const prodIndex = products2.findIndex(prod => prod.id === update.id);
// products2[prodIndex] = update.changes; // modify values object 
products2[prodIndex] = {... products2[prodIndex], ...update.changes};
console.log(products2[prodIndex]); 

// retos 
// generar un array con la modificación sin modificar el original 
const products3 = [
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

const update2 = {
    id: "🥞",
    changes: {
        price: 200, 
        description: 'delicious'
    }
}

// crear un nuevo array sin modificar el original, agregando nuevas caracteristicas a un elemento en especifico 
const newArray = products3.map(product => {
    if(product.id === update2.id){
        product = {
            ...product,
            ...update2.changes
        }
    }
    return product
});

console.log(products3);
console.log(newArray);