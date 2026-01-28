function isBookApplicable(searchString) {
  const bookTitle = 'The fundamentals of JavaScript';
  
  // remove extra whitespace from searchString and turn into lowercase
  const cleanSearchString = searchString.replace(/\s+/g,' ').trim().toLowerCase();
  // turn bookTitle into lowercase
  const cleanBookTitle = bookTitle.toLowerCase();

  // return true or false based on availability of cleanSearchString in cleanBookTitle
  return cleanBookTitle.includes(cleanSearchString);
}

console.log(isBookApplicable("javascript"));
console.log(isBookApplicable("javascript "));
console.log(isBookApplicable("python"))
console.log(isBookApplicable("JavaScript"));
console.log(isBookApplicable("JAVASCRIPT"));
