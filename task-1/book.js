function isBookApplicable(searchString) {
      const bookTitle = "The fundamentals of JavaScript";
    
    const normalizedSearch = searchString.trim().toLowerCase();
    const normalizedTitle = bookTitle.toLowerCase();
    
    return normalizedTitle.includes(normalizedSearch);


}
// Example usage:

console.log(isBookApplicable("javascript"));
// Output: true

console.log(isBookApplicable("javascript "));
// Output: true

console.log(isBookApplicable("python"));
// Output: false

console.log(isBookApplicable("JavaScript"));
// Output: true

console.log(isBookApplicable("JAVASCRIPT"));
// Output: true
