function isBookApplicable(searchString) {
  const BookTitles = "The fundamentals of JavaScript";
  const normalizedBookTitles = BookTitles.toLowerCase();
  const normalizedSearchString = searchString.trim().toLowerCase();
  return normalizedBookTitles.includes(normalizedSearchString);
}
// Sample tests
console.log(isBookApplicable("javascript"));
console.log(isBookApplicable("javascript "));
console.log(isBookApplicable("python"));
console.log(isBookApplicable("JavaScript"));
console.log(isBookApplicable("JAVASCRIPT"));
console.log(isBookApplicable("  JavaScript  "));
console.log(isBookApplicable("fundamentals"));
console.log(isBookApplicable("Fundamentals of JavaScript"));
console.log(isBookApplicable("The fundamentals of JavaScript"));
console.log(isBookApplicable("The fundamentals of JavaScript!"));
