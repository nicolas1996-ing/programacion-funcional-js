// not return array
// const letters = ["a", "b", "c"];

// imperativa
// default
for (let index = 0; index <= letters.length; index++) {
  const element = letters[index];
  console.log("for", element);
}

// declarativa
// for-each
letters.forEach((letter) => console.log("foreach", letter));


const letters = ["a", "b", "c"];
letters.forEach((value) => {
  // aqui va el codigo
  console.log( value);
});
