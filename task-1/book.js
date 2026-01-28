function isBookApplicable(searchString) {
const bookTitle = 'The fundamentals of JavaScript';
// remove extra whitespace and turn into lowercase
const cleanSearchString = searchString.replace(/\s+/g,' ').trim().toLowerCase();
const cleanBookTitle = bookTitle.toLowerCase();

 return cleanBookTitle.includes(cleanSearchString);
}
console.log(isBookApplicable("javascript"));
console.log(isBookApplicable("javascript "));
console.log(isBookApplicable("python"))
console.log(isBookApplicable("JavaScript"));
console.log(isBookApplicable("JAVASCRIPT"));
