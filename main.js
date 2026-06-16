let userInput = prompt("Enter Date & time (e.g, 2026-05-04T6:10)");

let dateObject = new Date(userInput);

console.log("user input", userInput);
console.log("Date object", dateObject);