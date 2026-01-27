const bookName = "The fundamentals of JavaScript";

function isBookApplicable(searchString) {
  const cleanSearch = searchString.trim().toLowerCase(); 
  const cleanBook = bookName.toLowerCase();              

  const containWord = cleanBook.includes(cleanSearch);   
  return containWord;                                    
}
