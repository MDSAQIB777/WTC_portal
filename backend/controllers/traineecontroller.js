                            /*Implementation of trainee controller  */
/*Created by Ayush Pal */
/*Updated by Aditya Kant Kushwaha */
/*You can add as many as filters you want but look for query joining and if statement behiaviour */
import client from '../config.js';
import dotenv from 'dotenv';
import { updateStatuses } from '../services/Status.js';
import { setCompletionDate } from "../services/completionDate.js";
import { getTrainingSplit } from '../services/traineedes.js';
import { generateTicketId } from '../services/uniqueid.js';
import { parseDate } from '../services/dateParsing.js';

dotenv.config();

export const traineedetail = async (req, res) => {
  try {
    const {
      application_id,
      ticket_id,
      trainee_description,
      unit_custodian_otherDetails,
      training_period,
      remarks,
      designation,
      end_date
    } = req.body;

    console.log(end_date)

    // Make sure we stringify the array to insert into jsonb field
    const jsonbTrainingDescription = await getTrainingSplit(training_period);

    const query = `
      INSERT INTO WTC_Trainees_Details (
        application_id,
        ticket_id,
        trainee_description,
        unit_custodian_otherdetails,
        training_period,
        training_description_days,
        remarks,
        designation
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7,$8)
    `;

    const values = [
      application_id,
      ticket_id,
      trainee_description,
      unit_custodian_otherDetails,
      training_period,
      jsonbTrainingDescription, // must be stringified before inserting
      remarks,
      designation
    ];

    await client.query(query, values);

    //After inserting trainee details , update the completion date of training in registration table
    const updateQuery = `UPDATE registration 
    SET end_date = $1
    WHERE application_id = $2`

    await client.query(updateQuery , [parseDate(end_date) , application_id])

    res.status(201).json({ message: "Trainee details saved successfully" });
  } catch (error) {
    console.error("Registration error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

export const updateTraineeStatus = async(req, res)=>{
 try{
  await updateStatuses();
  res.json({ message: 'Statuses updated successfully' });
 }
 catch(err){
      res.status(500).json({ error: 'Failed to update statuses' });
 }
}

export const filterTrainee = async(req,res)=>{
    try{
      const{name, email, phone_no, trainee_description, unit_custodian_otherDetails, training_period, batch,
        remarks, Fyear, Cyear, status, ticket_id
      }=req.query;
         
      const hasRealFilter = [
        name, email, phone_no, trainee_description,
        unit_custodian_otherDetails, training_period, remarks,
        Fyear, Cyear, status, ticket_id
      ].some(v => v !== undefined && String(v).trim() !== '');

      if (!hasRealFilter) {
        return res.status(200).json([]);
      }
      
      let query = `
      SELECT
      w.ticket_id,r.name,r.date_of_appointment, r.end_date, 
      w.trainee_description, w.unit_custodian_otherDetails, w.training_period, w.training_description_days, w.remarks, w.status
      FROM registration r JOIN wtc_trainees_details w ON r.application_id = w.application_id
      WHERE 1=1
      `;
      let from_date=null;
      let to_date=null;
      if(Fyear){
        from_date=`${Fyear}-04-01`;
        to_date=`${Number(Fyear)+1}-03-31`;
      }
      if(Cyear){
        // Cyear=2020-2021
        let cy=Cyear.split('-');
        from_date=`${cy[0]}-01-01`;
        to_date=`${cy[1]}-12-31`;
      }
      // console.log(from_date);
      // console.log(to_date);
      const params = [];

      //Apply filters only if values are present
      //for ticket_id
      if (ticket_id) {
        params.push(ticket_id)
        query += ` AND w.ticket_id = $${params.length}`;
      }
      //for name
      if (name) {
        params.push(name)
        query += ` AND r.name = $${params.length}`;
      }
      //for email
      if (email) {
        params.push(email)
        query += ` AND r.email = $${params.length}`;
      }
      //for usephone
      if (phone_no) {
        params.push(phone_no)
        query += ` AND r.phone_no = $${params.length}`;
      }
      //trainee_description
      if (trainee_description) {
        params.push(trainee_description)
        query += ` AND w.trainee_description = $${params.length}`;
      }
      //unit_custodian_otherDetails
      if (unit_custodian_otherDetails) {
        params.push(unit_custodian_otherDetails)
        query += ` AND w.unit_custodian_otherDetails = $${params.length}`;
      }
      //training_period
      if (training_period) {
        params.push(training_period)
        query += ` AND w.training_period = $${params.length}`;
      }
      // //batch
      // if (batch) {
      //   params.push(batch)
      //   query += ` AND w.batch = $${params.length}`;
      // }
      //remarks
      if (remarks) {
        params.push(remarks)
        query += ` AND w.remarks = $${params.length}`;
      }
      //from_date
      if (from_date) {
        params.push(from_date);
        query += ` AND r.date_of_appointment >= $${params.length}`;
      }

      if (to_date) {
        params.push(to_date);
        query += ` AND r.end_date <= $${params.length}`;
      }

      //status
      if (status) {
        params.push(status)
        query += ` AND w.status = $${params.length}`;
      }
      const result = await client.query(query, params);
    return res.status(200).json(result.rows);
    }catch(err){
      console.error('Query Error: ', err);
      res.status(500).json({error: 'Internal Server Error'});
     }
}

export const details = async (req, res) => {
  try {
    const { trainee_description } = req.query;
    // console.log(`Trainee description received: "${trainee_description}"`);
    const retrivequery = `SELECT * FROM trainees_details WHERE TRIM(trainee_description) = TRIM($1)`;
    const result = await client.query(retrivequery, [trainee_description]);
    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'No data found' });
    }

    return res.status(200).json(result.rows);
  } catch (error) {
    console.error('Error fetching trainee details:', error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
};

export const traineeid = async (req, res) => {
  const { trainee_description } = req.query;

  try {
    if (!trainee_description) {
      return res.status(400).json({ error: "trainee_description is required" });
    }

    let result = null;
     const unitstraineequery = await client.query(
      `SELECT unit_custodian_otherdetail FROM trainees_details WHERE trainee_description = $1`,
      [trainee_description]
    );

    const details = unitstraineequery.rows[0]; if (
      details &&
      Array.isArray(details.unit_custodian_otherdetail) &&
      details.unit_custodian_otherdetail.includes('Northern Railway Units & Depot')
    ) {
      result = null;
    } else {
      const getfirst = trainee_description.split(" ");
      const first = getfirst[0];
      result = await generateTicketId(first); 
    }

    return res.status(200).json({ ticket_id: result });
  } catch (error) {
    console.error("Error generating ticket ID:", error);
    return res.status(500).json({ error: `Internal Server Error: ${error.message}` });
  }
};

export const td = async(req, res)=>{
  try {
      const query=await client.query(`SELECT trainee_description from trainees_details`);
      res.status(200).json(query.rows);
  } catch (error) {
        return res.status(500).json({ error: 'Internal Server Error' });
  }
}

export const updaterecords = async (req, res) => {
  try {
    // 1. Validate and extract ticketId from request
    const { ticketId } = req.query;
    if (!ticketId) {
      return res.status(400).json({ error: "Ticket ID is required" });
    }

    // 2. Parse the ticket ID components
    const parts = ticketId.split('_');
    if (parts.length !== 2) {
      return res.status(400).json({ error: "Invalid ticket ID format" });
    }

    const [prefix, countStr] = parts;
    const count = parseInt(countStr);

    if (isNaN(count)) {
      return res.status(400).json({ error: "Invalid count in ticket ID" });
    }

    // 3. Update the database
    const result = await client.query(
      `UPDATE records SET entry_count = $1 WHERE firstl = $2`,
      [count, prefix]  // Fixed parameter order (was reversed in original)
    );

    // 4. Handle the result
    if (result.rowCount > 0) {
      return res.status(200).json({ message: "Record updated successfully" });
    } else {
      return res.status(404).json({ error: "No matching record found" });
    }

  } catch (error) {
    console.error("Update error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
};