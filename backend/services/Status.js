                   /*Finding of status of trainee(pending, ongoing, completed) */

/*Created by Ayush */

import client from '../config.js';
import dotenv from 'dotenv';
dotenv.config();


/* This logic should compare:
**today < start_date → status = 'pending'
**start_date <= today <= end_date → status = 'ongoing'
**today > end_date → status = 'completed'
*/

export const updateStatuses = async () =>{
  const basequery = `
  Update wtc_trainees_details w 
  SET status = CASE 
    WHEN CURRENT_DATE < r.date_of_appointment THEN 'pending'
    WHEN CURRENT_DATE > r.end_date THEN 'completed'
    ELSE 'ongoing'
  END
  FROM registration r
  WHERE w.application_id = r.application_id;
  `;
  try{
    const result = await client.query(basequery);
    console.log(`✔ ${result.rowCount} trainee statuses updated`);
  }catch(err){
    console.log('Failed to update statuses', err);
  }
};