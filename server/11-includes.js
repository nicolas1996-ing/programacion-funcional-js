// retorna un boolean 
// funciona para arrays y para strings 
const pets = ['cat', 'dog', 'duck'];
let includeInArray = false; 

for (let index = 0; index < pets.length; index++) {
    const element = pets[index];
    if(element === 'dog'){
        includeInArray = true; 
        break; 
    }
}

const rta2 = pets.includes('dog');
console.log('for: ', includeInArray);
console.log('include: ', rta2); 

const string1 = 'nicolas aristizabal';
const string2 = 'nicolas ar';
console.log(string1.includes(string2));