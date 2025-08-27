// filter: filter elements based in a condition
// can return: 0 element, all elements, minus elements

// array 
const words = ['spray', 'limit', 'elite', 'exuberant'];

// for 
const newArray = [];
for (let index = 0; index < words.length; index++) {
    const element = words[index];
    if(element.length > 6){
        newArray.push(element);
    }
}

const arrayFilter = words.filter(word => word.length > 6);
// console.log('array: ', words)
// console.log('for: ', newArray);
// console.log('filter: ', arrayFilter);

// objects 
const orders = [
    {
        customerName: 'nicolas',
        total: 120, 
        delivered: false
    },
    {
        customerName: 'alejandra',
        total: 20, 
        delivered: true
    },
    {
        customerName: 'alejandra',
        total: 80, 
        delivered: true
    },
    {
        customerName: 'camilo',
        total: 70, 
        delivered: false
    },
    {
        customerName: 'gabriela',
        total: 80, 
        delivered: false
    },
    {
        customerName: 'isabella',
        total: 90, 
        delivered: true
    },
];

const rta3 = orders.filter(item => item.delivered); // boolean 
console.log(rta3);
const rta4 = orders.filter(item => item.delivered && item.total >= 90);
// console.log(rta4);

// search 
const search = (query) => {
    return orders.filter(item => {
        return item.customerName.includes(query); // a string is contained is other 
    })
}

// console.log(search('a'));