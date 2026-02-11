function parseDateString(dateString) {
  const indexOfSpace = dateString.indexOf(" ");
  const format = dateString.substring(0, indexOfSpace);
  const date = dateString.substring(indexOfSpace);

  const [day, month, year] = date.split("-");

  if (isNaN(day) || isNaN(month) || isNaN(year)) {
    return "Invalid date!";
  }

  if (format === "DMY") {
    return { day, month, year };
  } else if (format === "MDY") {
    return { day: month, month: day, year };
  } else {
    return "Invalid format!";
  }
}

// console.log(parseDateString("MDY 10-21-1983"));
// console.log(parseDateString("DMY 21-10-1983"));
// console.log(parseDateString("DM 21-10-1983"));
// console.log(parseDateString(" "));
// console.log(parseDateString("DMY 21fsdfksdv;jf-10-1983"));
