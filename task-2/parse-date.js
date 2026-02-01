function parseDateString(dateString) {
    const [format, datePart] = String(dateString).trim().split(/\s+/);
    const numbers = datePart.split("-").map(Number);

    let day, month, year;

    if (format === "MDY") {
        [month, day, year] = numbers; // Month-Day-Year
    } else if (format === "DMY") {
        [day, month, year] = numbers; // Day-Month-Year
    } else {
        throw new Error("Unknown date format. Expected 'MDY' or 'DMY'.");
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

