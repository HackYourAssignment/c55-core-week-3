function parseDateString(dateString) {
    
    const formatType = dateString.substring(0,3);
    let day;
    let month;

    if (formatType === 'DMY') {
        day = Number(dateString.substring(4,6));
        month = Number(dateString.substring(7,9));
    } else {
        day = Number(dateString.substring(7,9));
        month = Number(dateString.substring(4,6));
    }
 
    const year = Number(dateString.substring(10,14));
    
    const date = {
        day: day,
        month: month,
        year: year
    }
    
    return date;
}