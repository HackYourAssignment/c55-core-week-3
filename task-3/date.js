const convertor = { 
    HoursToMinutes: (hours) => (hours * 60),
    MinutesToHours: (minutes) => (minutes / 60),
    DaysToHours: (days) => (days * 24),
    HoursToDays: (hours) => (hours / 24),
    MinutesToSeconds: (minutes) => (minutes * 60),
    SecondsToMinutes: (seconds) => (seconds / 60),
}

// sample tests

console.log(convertor.HoursToMinutes(72));      
console.log(convertor.MinutesToHours(480));       
console.log(convertor.DaysToHours(92));    
console.log(convertor.HoursToDays(180));  
console.log(convertor.MinutesToSeconds(5));  
console.log(convertor.SecondsToMinutes(360));

    