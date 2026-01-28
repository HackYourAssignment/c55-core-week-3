function parseDateString(dateString) {
  const [format, datePart] = dateString.trim().split(" ");
  const [first, second, year] = datePart.split("-").map(Number);

  if (format === "MDY") {
    return {
      day: second,
      month: first,
      year: year,
    };
  }

  if (format === "DMY") {
    return {
      day: first,
      month: second,
      year: year,
    };
  }
}

// Sample tests
console.log(parseDateString("MDY 10-21-2026"));
console.log(parseDateString("DMY 21-10-2026"));
console.log(parseDateString("MDY 03-15-1897"));
console.log(parseDateString("DMY 15-03-1897"));

