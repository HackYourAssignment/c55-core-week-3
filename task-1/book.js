function isBookApplicable(searchString) {
  const title = "The fundamentals of JavaScript"; 
    const inputText = normalizeText(searchString); 
    if (inputText.length === 0) return false; 
    const normalizedTitle = normalizeText(title); 
    return normalizedTitle.includes(inputText);
}

function normalizeText(s) { 
    return String(s).trim().toLowerCase().replace(/\s+/g, " "); 
    }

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