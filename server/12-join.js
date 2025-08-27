const elements = ['fire', 'water', 'air']; 

const separator = '--';
let rta = ''; 
for (let index = 0; index < elements.length; index++) {
    const element = elements[index];
    if(!(index === elements.length-1)){
        rta += element+separator; 
    }else{
        rta += element; 
    }
}
const rta2 = elements.join('--'); // create a string from array 
console.log('for: ', rta);
console.log('join: ', rta2); // fire--water--air 

//2. 
const title = 'curso de manipulacion de arrays';
const titleSplit = title.split(' '); // create array from string
console.log(titleSplit); // [ 'curso', 'de', 'manipulación', 'de', 'arrays' ]

const titleFin = title.split(' ').join('-').toLocaleLowerCase(); 
console.log(titleFin);

/*
    join() => create string from array  :::: arrays - unir por medio de ...
    split() => create array from string :::: strings - separar de acuerdo con ...
*/