function getLength(numbers) {
  return numbers.length;
}

function getSum(numbers) {
  return numbers.reduce((total, n) => total + n, 0);
}

function getMean(numbers) {
  return getSum(numbers) / getLength(numbers);
}

function getMin(numbers) {
  return Math.min(...numbers);
}

function getMax(numbers) {
  return Math.max(...numbers);
}

function getRange(numbers) {
  return getMax(numbers) - getMin(numbers);
}

function getEvens(numbers) {
  return numbers.filter((n) => n % 2 === 0);
}

function getOdds(numbers) {
  return numbers.filter((n) => n % 2 !== 0);
}

function convertStringToNumbers(commaSeparatedNumbers) {
  return commaSeparatedNumbers.split(",").map(Number);
}

function describeNumbers(numbers) {
  console.log(numbers);
  console.log(`You have given ${getLength(numbers)} numbers.`);
  console.log(`The sum of your numbers is ${getSum(numbers)}.`);
  console.log(`The mean of your numbers is ${getMean(numbers)}.`);
  console.log(`The smallest of your numbers is ${getMin(numbers)}.`);
  console.log(`The largest of your numbers is ${getMax(numbers)}.`);
  console.log(`The range of your numbers is ${getRange(numbers)}.`);
  console.log(`The even numbers you gave are ${getEvens(numbers)}.`);
  console.log(`The odd numbers you gave are ${getOdds(numbers)}.`);
}

const userInputString = prompt(
  "Please enter some integers separated by commas.",
  "28,-15,30,975,400"
);
const numbers = convertStringToNumbers(userInputString);
describeNumbers(numbers);
