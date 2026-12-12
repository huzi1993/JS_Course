//##################################### 1 #####################################

// let mix = [1, 2, 3, "E", 4, "l", "z", "e", "r", 5, "o"];

// // Elzero

// let result = mix.map(function (ele) {
//   if (typeof ele === "string") {
//     return ele;
//   } else {
//     return "";
//   }
// }).reduce( function (acc, current) {
//   return acc + current
// });

//   console.log(result)

//##################################### 2 #####################################

// let myString = "EElllzzzzzzzeroo";

// // Elzero
// let result = "";
// let letters = myString.split("").filter(function (ele) {
//   if (result.includes(ele)) {
//     return false;
//   } else {
//     return (result += ele);
//   }
// });

// console.log(result);

//##################################### 3 #####################################

// let myArray = ["E", "l", "z", ["e", "r"], "o"];

// // Elzero
// let result = myArray.reduce(function (acc, current) {
//   if (Array.isArray(current)) {
//     return acc += current.join("");
//   } else {
//     return acc + current;
//   }
// });

// console.log(result);

//##################################### 4 #####################################

// let numsAndStrings = [1, 10, -10, -20, 5, "A", 3, "B", "C"];

// // [-1, -10, 10, 20, -5, -3]

// let result = numsAndStrings.filter(function(ele) {
//   {
//     return typeof ele !== "string"
//   }
// }).map(function (ele) {
//   return -ele
// })

// console.log(result);

//##################################### 5 #####################################

let nums = [2, 12, 11, 5, 10, 1, 99];

// 500
let result = nums.reduce(function (acc, current) {
  if (current % 2 !== 0) {
    return acc + current;
  } else {
    return acc * current;
  }
}, 1);

console.log(result);
