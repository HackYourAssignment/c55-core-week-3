function isBookApplicable(searchString) {
  const bookName = "The fundamentals of JavaScript".toLowerCase();
  const pureString = searchString.trim().toLowerCase();

  if(!pureString) return false;

  return bookName.includes(pureString); 
}

// console.log(isBookApplicable("javascript"));
// console.log(isBookApplicable("j2vascript "));
// console.log(isBookApplicable("python"));
// console.log(isBookApplicable("JavaScript"));
// console.log(isBookApplicable("JAVASCRIPT"));
// console.log(isBookApplicable("fundamentals"));
// console.log(isBookApplicable("fundamentals of1 JavaScript"));
// console.log(isBookApplicable(" "));