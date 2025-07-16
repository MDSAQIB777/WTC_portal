export const getMonthList = (start, end) =>{
    const startDate = new Date(start);
    const endDate = new Date(end);
    const months = [];

    startDate.setDate(1); //set to fist day of the month

    while(startDate <= endDate){
        const month = startDate.toLocaleString('default', {month:'long'});
        const year = startDate.getFullYear();
        const label = `${month} ${year}`;
        const value = `${year}-${String(startDate.getMonth()+1).padStart(2,'0')}`;
        months.push({label, value});
        startDate.setMonth(startDate.getMonth()+1);
    }
    return months;

}