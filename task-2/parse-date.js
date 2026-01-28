const parseDateString = (input) => {
  const separatorPosition = input.indexOf(" ");
  if (separatorPosition === -1) return "Invalid date input";

  const dateFormat = input.slice(0, separatorPosition);
  const rawDate = input.slice(separatorPosition + 1);

  const firstHyphen = rawDate.indexOf("-");
  const secondHyphen = rawDate.lastIndexOf("-");

  const partOne = Number(rawDate.slice(0, firstHyphen));
  const partTwo = Number(rawDate.slice(firstHyphen + 1, secondHyphen));
  const yearValue = Number(rawDate.slice(secondHyphen + 1));

  if (isNaN(partOne) || isNaN(partTwo) || isNaN(yearValue)) {
    return "Invalid date input";
  }

  if (dateFormat === "MDY") {
    return {
      month: partOne,
      day: partTwo,
      year: yearValue
    };
  }

  if (dateFormat === "DMY") {
    return {
      day: partOne,
      month: partTwo,
      year: yearValue
    };
  }

  return "Invalid date input";
};
