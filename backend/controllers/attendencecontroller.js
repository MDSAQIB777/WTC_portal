                                        /*Handles all the control related to attendence */
//By Ayush Pal

import client from '../config.js';
import dotenv from 'dotenv';
import { getMonthList } from '../services/getMonthList.js';


export const monthPrefill = async (req, res) => {
  //getting ticket id from frontend
  const { ticket_id } = req.query;

  try {
    //extracting startdate, end_date from other tables
    const ticketResult = await client.query(`
      SELECT r.date_of_appointment AS startdate, r.end_date
      FROM registration r
      JOIN wtc_trainees_details wtd ON r.application_id = wtd.application_id
      WHERE wtd.ticket_id = $1`,
      [ticket_id]
    );
    //if ticket id not found
    if (ticketResult.rows.length === 0) {
      console.log('Ticket not found:', ticket_id);
      return res.status(400).json({ message: 'Ticket not found' });
    }

    //getting start date and end_date from above result
    const { startdate, end_date } = ticketResult.rows[0];

    //getting how many months will start date and end date contain
    const months = getMonthList(startdate, end_date); 

    const attendanceResult = await client.query(
      `SELECT month, total_working_days, leave_taken, official_holidays,percentage
       FROM attendance
       WHERE ticket_id = $1`,
      [ticket_id]
    );

    const existing = {};
    attendanceResult.rows.forEach(row => {
      existing[row.month] = row;
    });

    const finalData = months.map(({ label }) => {
      if (existing[label]) {
        const { total_working_days, leave_taken, official_holidays,percentage} = existing[label];
        // const present = total_working_days - leave_taken - official_holidays;
        // const percentage = total_working_days > 0 ? Math.round((present / total_working_days) * 100) : 0;

        return {
          month: label,
          total_working_days,
          leave_taken,
          official_holidays,
          percentage
        };
      } else {
        return {
          month: label,
          total_working_days: 0,
          leave_taken: 0,
          official_holidays: 0,
          percentage: 0
        };
      }
    });

    res.status(200).json(finalData);
  } catch (error) {
    console.error('Error in monthPrefill:', error);
    res.status(500).json({ message: 'Internal server error', error });
  }
};


export const attendenceSave = async (req, res) => {
  const { ticket_id, attendanceData } = req.body;

  try {
    await client.query('BEGIN');

    for (const row of attendanceData) {
      const { month, total_working_days, leave_taken, official_holidays, percentage } = row;
      // we had used excluded if there is no new data then it will include new data if there is exisiting data the it will update that
      await client.query(
        `INSERT INTO attendance (ticket_id, month, total_working_days, leave_taken, official_holidays,percentage)
         VALUES ($1, $2, $3, $4, $5, $6)
         ON CONFLICT (ticket_id, month) DO UPDATE
         SET total_working_days = EXCLUDED.total_working_days,
             leave_taken = EXCLUDED.leave_taken,
             official_holidays = EXCLUDED.official_holidays,
             percentage = EXCLUDED.percentage`,
        [ticket_id, month, total_working_days, leave_taken, official_holidays, percentage]
      );
    }

    await client.query('COMMIT');
    res.status(200).json({ message: 'Attendance saved successfully' });
  } catch (err) {
    await client.query('ROLLBACK');
    console.error('Attendance Save Error:', err);
    res.status(500).json({ error: 'Database error', details: err });
  }
};
