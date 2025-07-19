                        /*Calculation of end_date after course work filling */
/*by Sahil */
/*Need to write explaination of logic here?? */
import client from "../config.js";

export const setCompletionDate = async (application_id , training_period) => {
    const len = training_period.length;
    let training_days = 0;
    if (training_period[len - 1] === 'Y') {
        training_days = (parseInt(training_period.slice(0, len - 2)) * 365)-1;
    }
    if( training_period[len - 1] === 'M') {
        training_days = (parseInt(training_period.slice(0, len - 2)) * 30)-1;
    }
    if( training_period[len - 1] === 'W') {
        training_days = (parseInt(training_period.slice(0, len - 2)) * 7)-1;
    }
    if( training_period[len - 1] === 'D') {
        training_days = (parseInt(training_period.slice(0, len - 2)))-1;
    }
    const query = `
        UPDATE registration
        SET end_date = date_of_appointment + ($2 || ' days')::interval
        WHERE application_id = $1
        RETURNING end_date;
    `;

        try {
            const update = await client.query(query , [application_id , training_days]);
            return { message: `Completion data updated` , end_date: update.rows[0].end_date };
        } catch (error) {
            console.error("Error computing completion date:", error);
            throw new Error("Failed to compute completion date");
            
        }
};
