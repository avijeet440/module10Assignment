// 1
function calculateDifference(a, b) {
  return a - b;
}
console.log(calculateDifference(10, 5));

//2

function isOdd(num) {
  return num % 2 !== 0;
}
console.log(isOdd(3)); // true
console.log(isOdd(6)); //false

//3
// Function to find the smallest number in an array
function findMin(arr) {
  return Math.min(...arr);
}

// Example
console.log(findMin([5, 2, 9, 1, 7])); // 1

// 4) Filter even numbers
function filterEvenNumbers(arr) {
  return arr.filter((num) => num % 2 === 0);
}

// Example
console.log(filterEvenNumbers([1, 2, 3, 4, 5, 6])); // [2, 4, 6]

// 5) Sort array in descending order
function sortArrayDescending(arr) {
  return [...arr].sort((a, b) => b - a);
}

// Example
console.log(sortArrayDescending([5, 2, 9, 1])); // [9, 5, 2, 1]

// 6) Lowercase first letter
function lowercaseFirstLetter(str) {
  return str.charAt(0).toLowerCase() + str.slice(1);
}

// Example
console.log(lowercaseFirstLetter("Hello")); // "hello"

// 7) Find average of array
function findAverage(arr) {
  let sum = arr.reduce((total, num) => total + num, 0);
  return sum / arr.length;
}

// Example
console.log(findAverage([2, 4, 6, 8])); // 5

// 8) Check leap year
function isLeapYear(year) {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

// Example
console.log(isLeapYear(2024)); // true
console.log(isLeapYear(1900)); // false
console.log(isLeapYear(2000)); // true
