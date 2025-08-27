// concat : no modify original array, create a new array 

const elements = [1,1,2,2]; 
const otherElements = [3,3,4,4]; 

const newArray = [...elements]; // no create memory reference 
for (let index = 0; index < otherElements.length; index++) {
    const element = otherElements[index];
    newArray.push(element); // concat 
}
const rta = elements.concat(otherElements); // create a new array 
const rta2 = [...elements, ...otherElements];
const rta3 = [...elements, ...'random']; //[1,   1,   2,   2,   'r','a', 'n', 'd', 'o', 'm']
const rta4 = elements.concat('random'); // concat with strings:  [ 1, 1, 2, 2, 'random' ]

console.log('for: ',newArray);  
console.log('concat: ', rta);
console.log('concat with strings: ', rta4)
console.log('sprit operations: ', rta2);
console.log('sprit with strings: ', rta3);