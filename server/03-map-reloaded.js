// map reloaded -> select and clean data 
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
]

ordersTotals = orders.map(item => item.total);
// console.log(orders);
// console.log(ordersTotals);

// const rta2 = orders.map(item => {
//     item.tax = .19; // Modify orders and rta2 : add new attribute. here orders is muttable 
//     return item; 
// });
// console.log(orders);
// console.log(rta2);

const rta3 = orders.map(item => {
    return {
        ...item, // copy object. No modify orders. here orders is inmutable 
        tax: 0.19
    }
});

console.log(orders);
// console.log(rta3);
// console.log(ordersTotals);