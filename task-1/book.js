function isBookApplicable(searchString) {

  const bookTitle = 'The fundamentals of JavaScript'.toLocaleLowerCase();
  const query = searchString.trim().toLocaleLowerCase();

  if (bookTitle.includes(query)) {
    return true;
  } else {
    return false;
  }


}
