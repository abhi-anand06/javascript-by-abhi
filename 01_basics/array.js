const myArr=[0,1,2,3,4,5,true,"abhi"]
console.log(myArr[0]);

// array methods
myArr.push(6)
console.log(myArr);

console.log(myArr.includes(5));

// slice,splice

console.log("a",myArr);
const myn1=myArr.slice(1,3)

console.log(Array.from("abhi"));

let score1=100
let score2=200
let score3=300
console.log(Array.from(score1,score2,score3));
