let myString = "1,2,3,EE,l,z,e,r,o,_,W,e,b,_,S,c,h,o,o,l,2,0,Z";

let solution = myString
  .split(",")
  .filter(function (ele) {
    return isNaN(parseInt(ele)) && ele !== "Z";
  })
  .map(function (ele) {
    return ele === "_" ? " " : ele === "EE" ? "E" : ele;
  })
  // .map(function (ele) {
  //   return ele.startsWith("EE") ? "E" : ele;
  // })
  .reduce(function (acc, cur) {
    return acc + cur;
  });

console.log(solution);
