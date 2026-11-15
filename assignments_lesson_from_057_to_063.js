//##################################### 1 #####################################

// function sayHello(theName, theGender = "") {
//   if (theGender === "Male") {
//     console.log(`Hello Mr ${theName}`);
//   } else if (theGender === "Female") {
//     console.log(`Hello Miss ${theName}`);
//   } else {
//     console.log(`Hello ${theName}`);
//   }
// }

// // Needed Output
// sayHello("Osama", "Male"); // "Hello Mr Osama"
// sayHello("Eman", "Female"); // "Hello Miss Eman"
// sayHello("Sameh"); // "Hello Sameh"

//##################################### 2 #####################################

// function calculate(firstNum, secondNum, operation) {
//   if (arguments.length === 1) {
//     console.log("Second Number Not Found");
//   } else if (typeof secondNum === "number") {
//     switch (operation) {
//       case "add":
//         console.log(firstNum + secondNum);
//         break;
//       case "subtract":
//         console.log(firstNum - secondNum);
//         break;
//       case "multiply":
//         console.log(firstNum * secondNum);
//         break;
//       default:
//         console.log(firstNum + secondNum);
//         break;
//     }
//   } else {
//     console.log("Second Number Must Be A Number");
//   }
// }

// // Needed Output
// calculate(20); // Second Number Not Found
// calculate(20, 30); // 50
// calculate(20, 30, "add"); // 50
// calculate(20, 30, "subtract"); // -10
// calculate(20, 30, "multiply"); // 600
// calculate(20, "d", "multiply"); // 600

//##################################### 3 #####################################

// function ageInTime(theAge) {
//   if (theAge <= 10 || theAge >= 100) {
//     console.log("Age out of range");
//   } else {
//     console.log(`${theAge * 12} Months`);
//     console.log(`${theAge * 52} Weeks`);
//     console.log(`${theAge * 365} Days`);
//     console.log(`${theAge * 365 * 24} Hours`);
//     console.log(`${theAge * 365 * 24 * 60} Minutes`);
//     console.log(`${theAge * 365 * 24 * 60 * 60} Seconds`);
//   }
// }

// // Needed Output
// ageInTime(110); // Age Out Of Range
// ageInTime(38); // Months Example => 456 Months

//##################################### 4 #####################################

// function checkStatus(a, b, c) {
//   let name = "";
//   let age = 0;
//   let status;

//   /////////////////////////////////////////////    1    /////////////////////////////////////////////

//   // typeof a == "string"
//   //   ? (name = a)
//   //   : typeof a == "number"
//   //     ? (age = a)
//   //     : a === true
//   //       ? (status = "Available")
//   //       : (status = "Not Available");
//   // typeof b == "string"
//   //   ? (name = b)
//   //   : typeof b == "number"
//   //     ? (age = b)
//   //     : b === true
//   //       ? (status = "Available")
//   //       : (status = "Not Available");
//   // typeof c == "string"
//   //   ? (name = c)
//   //   : typeof c == "number"
//   //     ? (age = c)
//   //     : c === true
//   //       ? (status = "Available")
//   //       : (status = "Not Available");

//   /////////////////////////////////////////////    2    /////////////////////////////////////////////

//   // for (let i = 0; i < arguments.length; i++) {
//   //   if (typeof arguments[i] === "string") {
//   //     name = arguments[i];
//   //   } else if (typeof arguments[i] === "number") {
//   //     age = arguments[i];
//   //   } else if (typeof arguments[i] === "boolean") {
//   //     if (arguments[i] == true) {
//   //       status = "Available";
//   //     } else {
//   //       status = "Not Available";
//   //     }
//   //   }
//   // }

//   /////////////////////////////////////////////    3    /////////////////////////////////////////////

//   function checkValue(value) {
//     typeof value == "string"
//       ? (name = value)
//       : typeof value == "number"
//         ? (age = value)
//         : value === true
//           ? (status = "Available")
//           : (status = "Not Available");
//   }
//   checkValue(a);
//   checkValue(b);
//   checkValue(c);

//   console.log(`Hello ${name}, Your Age Is ${age}, You Are ${status} For Hire`);
// }

// // Needed Output
// checkStatus("Osama", 38, true); // "Hello Osama, Your Age Is 38, You Are Available For Hire"
// checkStatus(38, "Osama", true); // "Hello Osama, Your Age Is 38, You Are Available For Hire"
// checkStatus(true, 38, "Osama"); // "Hello Osama, Your Age Is 38, You Are Available For Hire"
// checkStatus(false, "Osama", 38); // "Hello Osama, Your Age Is 38, You Are Not Available For Hire"

//##################################### 5 #####################################

// function createSelectBox(startYear, endYear) {
//   document.write(`<select>`);
//   for (let i = startYear; i <= endYear; i++) {
//     document.write(`<option value="${i}">${i}</option>`);
//   }
//   document.write(`</select>`);
// }
// createSelectBox(2000, 2021);

//##################################### 6 #####################################

function multiply(...num) {
  let result = 1;
  let x;

  for (let i = 0; i < num.length; i++) {
    if (typeof num[i] === "string") {
      continue;
    } else {
      x = parseInt(num[i]);
    }
    result *= x;
  }
  console.log(result);
}

multiply(10, 20); // 200
multiply("A", 10, 30); // 300
multiply(100.5, 10, "B"); // 1000
