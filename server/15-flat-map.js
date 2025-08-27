const users = [
  { userId: 1, userName: "tom", attributes: ["nice", "cute"] },
  { userId: 2, userName: "mike", attributes: ["lovely"] },
  { userId: 3, userName: "nico", attributes: ["nice", "cool"] },
];

const rta = users.map((user) => user.attributes); // [ [ 'nice', 'cute' ], [ 'lovely' ], [ 'nice', 'cool' ] ]
const rta2 = rta.flat(); // [ 'nice', 'cute', 'lovely', 'nice', 'cool' ]
console.log("map+flat: ", rta2);

// flatMap
const rta3 = users.flatMap((user) => user.attributes); // [ 'nice', 'cute', 'lovely', 'nice', 'cool' ]
console.log("flatMap: ", rta3);

// exercise 2.
const calendars = {
  primaryCalendar: [
    {
      startDate: new Date(2021, 1, 1, 15),
      endDate: new Date(2021, 1, 1, 15, 30),
      title: "Cita 1",
    },
    {
      startDate: new Date(2021, 1, 1, 17),
      endDate: new Date(2021, 1, 1, 18),
      title: "Cita 2",
    },
  ],
  secondaryCalendar: [
    {
      startDate: new Date(2021, 1, 1, 12),
      endDate: new Date(2021, 1, 1, 12, 30),
      title: "Cita 2",
    },
    {
      startDate: new Date(2021, 1, 1, 9),
      endDate: new Date(2021, 1, 1, 10),
      title: "Cita 4",
    },
  ],
};

// array startDate 
const rta4 = calendars.primaryCalendar.map(calendar => calendar.startDate);
console.log(rta4);