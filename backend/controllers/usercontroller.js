                                /*Implementation of usercontroller */

/*By Sahil */                                
/*Note - Don't change file without discussing */
/*Rename ticket_id to application_id (Sahil)*/
/*Kindly Use date_of_appointment instead of start_date (Sahil)*/

import client from "../config.js";
import { generateTicketId } from "../services/uniqueid.js";
import { promises as fs } from "fs";
import path from "path";

const parseDate = (input) => {
  if (!input || typeof input !== "string") return null;
  const parts = input.split("/");
  if (parts.length === 3) {
    const [day, month, year] = parts;
    return `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
  }
  return input; // fallback if already correct
};
export const registerStudent = async (req, res) => {
  try {
    const {
      application_id,
      name,
      father_name,
      mother_name,
      dob,
      date_of_appointment,
      category,
      blood_group,
      marital_status,
      employee_number,
      nationality,
      mode_of_appointment,
      email,
      phone_no,
    } = req.body;

    if (
      !application_id ||
      !email ||
      !phone_no ||
      !name ||
      !father_name ||
      !mother_name ||
      !dob ||
      !date_of_appointment ||
      !category ||
      !nationality ||
      !mode_of_appointment
    ) {

      // If there is missing required fields, delete the uploaded file if it exists 
      if (req.file) {
        await fs.unlink(req.file.path, (err) => {
          if (err) console.error("Error deleting file:", err);
        });
      }
      return res
        .status(400)
        .json({ message: "All fields are required except picture." });
    }
    // const application_id = generateTicketId();

    let picturePath = null;

    // Rename the uploaded file to easily identify it later
    if (req.file) {
      const ext = path.extname(req.file.originalname);
      const newFileName = `${name}(${application_id})${ext}`;
      const newPath = path.join(req.file.destination, newFileName);

      try {
        await fs.rename(req.file.path, newPath);
        picturePath = newPath;
      } catch (err) {
        console.error("File rename error:", err);
        return res.status(500).json({ message: "File handling failed." });
      }
    }

    const query = `INSERT INTO registration (
        application_id, picture, name, father_name, mother_name, dob, 
        date_of_appointment, category, blood_group, marital_status, 
        employee_number, nationality, mode_of_appointment , email, phone_no
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15)
       RETURNING *`;
 
     const values = [
      application_id,
      picturePath,
      name,
      father_name,
      mother_name,
      parseDate(dob),
      parseDate(date_of_appointment),
      category,
      blood_group,
      marital_status,
      employee_number,
      nationality,
      mode_of_appointment,
      email,
      phone_no,
    ];

    console.log(picturePath);
    const user = await client.query(query, values);

    res.status(201).json({
      message: "User registered successfully",
      ticketID: application_id,
      user: user.rows[0],
    });
  } catch (error) {
    console.error("Registration error:", error);
    res.status(500).json({ error: error.message });
  }
};


export const contactDetails = async (req, res) => {
  try {
    const { application_id } = req.query;
    if (!application_id) {
      return res.status(400).json({ message: "Ticket ID is required" });
    }
    const { phone_no, email, city, state, address } = req.body;
    if (!phone_no || !email || !city || !state || !address) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const query = `
         UPDATE registration 
         SET phone_no = $1 , email = $2 , city = $3 , state = $4 , address = $5
         WHERE application_id = $6`;

    const values = [phone_no, email, city, state, address, application_id];

    const result = await client.query(query, values);

    if (result.rowCount === 0) {
      return res.status(404).json({ message: "Ticket ID not found" });
    }

    return res
      .status(200)
      .json({ message: "Contact details updated successfully" });
  } catch (error) {
    console.error("Error updating contact details:", error);
    return res.status(500).json({ error: error.message });
  }
};

export const getUserByTicketId = async (req, res) => {
  const {ticket_id , employee_number} = req.query;
  console.log("Ticket ID:", ticket_id);
  console.log("Employee Number:", employee_number);
  if (!ticket_id && !employee_number) {
    return res.status(400).json({ message: "Ticket ID or Employee Number is required" });
  }

  try {
    let query = `SELECT * FROM wtc_trainees_details w JOIN registration r 
    ON w.application_id = r.application_id`

    let values = []
    if(ticket_id) {
      query += ` WHERE w.ticket_id = $1`;
      values.push(ticket_id);
    }

    else if(employee_number) {
      query += ` WHERE r.employee_number = $1`;
      values.push(employee_number);
    }

    const result =  await client.query(query, values);
    if (result.rows.length === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json(result.rows[0]);
  }catch (error) {
    console.error("Error fetching user:", error);
    return res.status(500).json({ error: error.message });
  }
}
