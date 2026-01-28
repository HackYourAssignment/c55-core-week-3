const  bookTitle = "The fundamentals of JavaScript";

const cleanUpString = str =>  str.trim().toLowerCase();

const isBookApplicable = searchString => cleanUpString(bookTitle).includes(cleanUpString(searchString));

console.log(isBookApplicable("javascript"));
console.log(isBookApplicable("javascript "));
console.log(isBookApplicable("python"));
console.log(isBookApplicable("book"));
console.log(isBookApplicable("JAVASCRIPT"));