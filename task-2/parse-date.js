function parseDateString(dateString) {
    const dateObject = {}; // empty date object to return at the end

    const dateStringSplit = dateString.split(" "); // split the dateString by space
    const dateFormat = dateStringSplit[0]; // this is first part of splitted dateString: MDY or DMY
    const dateFullString = dateStringSplit[1]; // this second part of splitted dateString: e.g. 10-21-1983
    const dateFullStringSplit = dateFullString.split("-"); // split dateFullString by dash

    // add key:value pairs of day and month to the empty dateObject created earlier in this function
    if(dateFormat === "MDY") {
        dateObject.day = Number(dateFullStringSplit[1]);
        dateObject.month = Number(dateFullStringSplit[0]);
    } else if(dateFormat === "DMY") {
        dateObject.day = Number(dateFullStringSplit[0]);
        dateObject.month = Number(dateFullStringSplit[1]);
    }
    

    // add key:value pair of year to the dateObject created earlier in this function
    dateObject.year = Number(dateFullStringSplit[2]);

    return dateObject; // return the date object with key:value pairs of day, month, and year
}



console.log(parseDateString("MDY 10-21-1983"));
// Output: { day: 21, month: 10, year: 1983 }

console.log(parseDateString("DMY 21-10-1983"));
// Output: { day: 21, month: 10, year: 1983 }

console.log(parseDateString("MDY 03-15-2024"));
// Output: { day: 15, month: 3, year: 2024 }

console.log(parseDateString("DMY 15-03-2024"));
// Output: { day: 15, month: 3, year: 2024 }