// some : return booelan value

const number = [1, 2, 3, 4, 5];

let rta = false;
for (let index = 0; index < number.length; index++) {
  const element = number[index];
  if (element % 2 === 0) {
    rta = true;
    break;
  }
}
console.log(rta);

const rta2 = number.some((item) => item % 2 === 0);
console.log(rta2);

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

const orderDelivered = orders.some(order => order.delivered)
console.log('order delivered ? ', orderDelivered);

const dates = [
    {
        startDate : new Date(2021, 1, 1, 10), // yyyy/mm/dd/hh
        endDate : new Date(2021, 1, 1, 11),
        title: 'cita de trabajo'
    },
    {
        startDate : new Date(2021, 1, 1, 15),
        endDate : new Date(2021, 1, 1, 30),
        title: 'cita con mi jefe'
    },
    {
        startDate : new Date(2021, 1, 1, 20),
        endDate : new Date(2021, 1, 1, 21),
        title: 'cena'
    }
];

const newAppoinment = {
    startDate : new Date(2021, 1, 1, 8), // 08:00am 
    endDate : new Date(2021, 1, 1, 9, 30), // 09:30am
}

const areIntervalsOverlapping = require('date-fns/areIntervalsOverlapping');
const isOverloap = (newDate) =>{
    return dates.some(date => {
        return areIntervalsOverlapping(
            // compare dates ... 
            {
                start: date.startDate,
                end: date.endDate
            },
            {
                start: newDate.startDate,
                end: newDate.endDate
            }
        )
    })
}

console.log('someDate ? ', isOverloap(newAppoinment));