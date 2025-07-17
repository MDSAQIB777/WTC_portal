                                                        /*function to get month list*/ 
/*By Ayush Pal */

export const getMonthList = (start, end) =>{

    //Converts both start and end to JavaScript Date objects to work with them using date manipulation functions.
    const startDate = new Date(start);
    const endDate = new Date(end);
    //intilizing an empty array for storing months
    const months = [];
    /*Ase store karne ki kosis
    [
        { label: "July 2025", value: "2025-07" },
        { label: "August 2025", value: "2025-08" },
        ...
        ]
    */

    startDate.setDate(1); //set to fist day of the month

    while(startDate <= endDate){
        const month = startDate.toLocaleString('default', {month:'long'});//Extracts the full month name (e.g., "July") from startDate.
        const year = startDate.getFullYear();//Extracts the year from startDate.
        const label = `${month} ${year}`;//set the data into July 2025 format
        const value = `${year}-${String(startDate.getMonth()+1).padStart(2,'0')}`;
        /*machine readable form 2025 01 
        startDate.getMonth() + 1: getMonth() returns 0-based month (0 = Jan), so we add 1.
        .padStart(2, '0'): Ensures month has 2 digits*/
        months.push({label, value});
        startDate.setMonth(startDate.getMonth()+1);
    }
    return months;
}