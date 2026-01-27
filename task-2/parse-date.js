function parseDateString(dateString) {
  const format = dateString.slice(0, 3);  // "MDY" або "DMY"
  const datePart = dateString.slice(4);   // "10-21-1983"

  const first = Number(datePart.slice(0, 2));
  const second = Number(datePart.slice(3, 5));
  const year = Number(datePart.slice(6, 10));

  let day;
  let month;

  if (format === "MDY") {
    month = first;
    day = second;
  } else if (format === "DMY") {
    day = first;
    month = second;
  } else {
    console.log("Wrong format. Use MDY or DMY");
    return null;
  }

  return { day, month, year };
}


console.log(parseDateString("MDY 10-21-1983"));
// Output: { day: 21, month: 10, year: 1983 }

console.log(parseDateString("DMY 21-10-1983"));
// Output: { day: 21, month: 10, year: 1983 }

console.log(parseDateString("MDY 03-15-2024"));
// Output: { day: 15, month: 3, year: 2024 }

console.log(parseDateString("DMY 15-03-2024"));
// Output: { day: 15, month: 3, year: 2024 }