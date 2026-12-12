//profile.js - my profile card and variable types check
const firstName = "სოფიო";
const city = "ქარელის რაიონი";
let age = 53;
let sessionsDone = 1;
let isStudent = true;

sessionsDone = sessionsDone + 1;

console.log(`Hi, I am ${firstName} from ${city}. Age: ${age}, sessions done: ${sessionsDone}, student: ${isStudent}. `);

console.log(typeof firstName);
console.log(typeof sessionsDone);
console.log(typeof isStudent);