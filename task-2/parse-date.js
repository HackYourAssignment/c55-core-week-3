function parseDateString(dateString) {
    const indexOfSpace = dateString.indexOf(" ");
    const format = dateString.substring(0, indexOfSpace);
    const date = dateString.substring(indexOfSpace);

    const firstDash = date.indexOf("-");
    const lastDash = date.lastIndexOf("-");

    const first = Number(date.substring(0, firstDash));
    const second = Number(date.substring(firstDash + 1, lastDash));
    const third = Number(date.substring(lastDash + 1));

    if(isNaN(first) || isNaN(second) || isNaN(third)){
        return 'Invalid date!';
    }

    if(format === "MDY"){
        return {day: second, month: first, year: third }
    } else if(format === "DMY"){
        return {day: first, month: second, year: third }
    } else {return 'Invalid format!'}

  }

// console.log(parseDateString("MDY 10-21-1983"));
// console.log(parseDateString("DMY 21-10-1983"));
// console.log(parseDateString("DM 21-10-1983"));
// console.log(parseDateString(" "));
// console.log(parseDateString("DMY 21fsdfksdv;jf-10-1983"));