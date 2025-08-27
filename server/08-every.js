// return true-false cuando todos los elementos cumplen con una condición 
const numbers = [1,20,30,4,49];
let rta = true; 

for (let index = 0; index < numbers.length; index++) {
    const element = numbers[index];
    if(element > 50){
        rta = false;
        break;
    }
}
const rta2 = numbers.every(item => item <= 50);

console.log('for: ' ,rta);
console.log('every: ', rta2);


const team = [
    {
      name: "Nicolas",
      age: 12,
    },
    {
      name: "Andrea",
      age: 8,
    },
    {
      name: "Zulema",
      age: 2,
    },
    {
      name: "Santiago",
      age: 18,
    },
  ];

  const rta3 = team.every(player => player.age < 40);
  console.log('player: ', rta3)