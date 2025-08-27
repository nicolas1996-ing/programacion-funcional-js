const items = [1, 3, 2, 3];

// return an object
let obj = {};
const res = items.reduce((obj, item) => {
  if (!obj[item]) {
    obj[item] = 1; // {'obj[item]': 1}
  } else {
    obj[item] += 1;
  }
  return obj;
}, {});


console.log(res); // histograma

const data = [
  {
    name: "Nicolas",
    level: "low",
  },
  {
    name: "Marcos",
    level: "low",
  },
  {
    name: "Luciana",
    level: "hight",
  },
  {
    name: "Andres",
    level: "hight",
  },
  {
    name: "Gabriela",
    level: "medium",
  },
];

const personByLevel = data
  .map((d) => d.level) // ['low','low','hight','hight','medium']
  .reduce((obj, item) => {
    if (!obj[item]) {
      obj[item] = 1;
    } else {
      obj[item] += 1;
    }
    return obj;
  }, {});

console.log(personByLevel); // histograma

// exercise
const dataEx = [1, 2, 3, 4, 5, 6, 7, 8, 9, 9, 10];
const resRange = dataEx.reduce((obj, item) => {
  if (item >= 1 && item <= 5) {
    obj["1-5"] ? (obj["1-5"] += 1) : (obj["1-5"] = 1);
  }
  if (item >= 6 && item <= 8) {
    obj["6-8"] ? (obj["6-8"] += 1) : (obj["6-8"] = 1);
  }
  if (item >= 9 && item <= 10) {
    obj["9-10"] ? (obj["9-10"] += 1) : (obj["9-10"] = 1);
  }
  return obj;
}, {});
console.log(resRange);
