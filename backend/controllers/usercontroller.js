                  /*Implementation of usercontroller */

/*By Sahil */
/*Updated by Aditya Kant Kushwaha */

/*Note - Don't change file without discussing */
/*Rename ticket_id to application_id (Sahil)*/
/*Kindly Use date_of_appointment instead of start_date (Sahil)*/

import { fileURLToPath } from "url";
import client from "../config.js";
import { generateTicketId } from "../services/uniqueid.js";
import { promises as fs } from "fs";
import path from "path";
import { setCompletionDate } from "../services/completionDate.js";
import { parseDate } from "../services/dateParsing.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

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

    //Check if the applicants age is at least 18 years at the time of appointment
    const dobDate = new Date(dob);
    const appointmentDate = new Date(date_of_appointment);
    const age = appointmentDate.getFullYear() - dobDate.getFullYear();
    const monthDiff = appointmentDate.getMonth() - dobDate.getMonth();
    const dayDiff = appointmentDate.getDate() - dobDate.getDate();
    if(
      (age < 18) ||
      (age === 18 && monthDiff < 0) ||
      (age === 18 && monthDiff === 0 && dayDiff < 0)
    ) {
      // If the age is less than 18, delete the uploaded file if it exists
      if (req.file) {
        await fs.unlink(req.file.path, (err) => {
          if (err) console.error("Error deleting file:", err);
        });
      }
      return res.status(400).json({ message: "You must be at least 18 years old at the time of appointment" });
    }

    let picturePath = null;

    // Rename the uploaded file to easily identify it later
    if (req.file) {
      const ext = path.extname(req.file.originalname);
      const newFileName = `${name.trim().replace(/\s+/g , '')}(${application_id})${ext}`;
      const newPath = path.join(req.file.destination, newFileName);

      try {
        await fs.rename(req.file.path, newPath);
        picturePath = newPath.split(`\\`)[1];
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
    return res.status(500).json({message: error?.detail });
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
  const { ticket_id, employee_number } = req.query;
  console.log("Ticket ID:", ticket_id);
  console.log("Employee Number:", employee_number);
  if (!ticket_id && !employee_number) {
    return res
      .status(400)
      .json({ message: "Ticket ID or Employee Number is required" });
  }

  try {
    let query = `SELECT * FROM wtc_trainees_details w JOIN registration r 
    ON w.application_id = r.application_id`;

    const attendanceQuery = `SELECT * FROM attendance WHERE ticket_id = $1`
    let values = [];
    if (ticket_id) {
      query += ` WHERE w.ticket_id = $1`;
      values.push(ticket_id);
    } else if (employee_number) {
      query += ` WHERE r.employee_number = $1`;
      values.push(employee_number);
    }

    const result = await client.query(query, values);
    const attendance = await client.query(attendanceQuery , [ticket_id])
    console.log(attendance.rows)
    if (result.rows.length === 0) {
      return res.status(404).json({ message: "User not found" });
    }
    if(attendance.rows.length === 0) {
      return res.status(200).json({details : result.rows[0]})
    }

    return res.status(200).json({details : result.rows[0] , attendance : attendance.rows});
  } catch (error) {
    console.error("Error fetching user:", error);
    return res.status(500).json({ error: error.message });
  }
};

//If course details are not saved then delete the user
export const deleteUser = async (req, res) => {
  try {
    const {application_id} = req.query;
    if(!application_id) {
      return res.status(400).json({ message: "Application ID is required" });
    }

    //Check if the user exists or not
    const checkQuery = `SELECT * FROM registration WHERE application_id = $1`;
    const checkResult = await client.query(checkQuery, [application_id]);

    if (checkResult.rows.length === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    //Delete the user photo first than delete the user
    if (checkResult.rows[0].picture) {
      const picturePath = path.join(
        __dirname,
        "..",
        "students_images",
        checkResult.rows[0].picture
      );
      await fs.unlink(picturePath);
    }

    const deleteQuery = `DELETE FROM registration WHERE application_id = $1`;
    await client.query(deleteQuery, [application_id]);

    return res.status(200).json({ message: "User deleted successfully" });
    
  } catch (error) {
    console.error("Error deleting user:", error);
    return res.status(500).json({ error: error.message });
  }
}

//Delete all users whose course details are not saved everyday at 12:00 AM
export const deleteUsersWithoutCourseDetails = async () => {
  try {
    //First delete the user's photo if exists
    const searchQuery = `
      SELECT application_id, picture FROM registration 
      WHERE application_id NOT IN (SELECT application_id FROM wtc_trainees_details)
    `;
    const searchResults = await client.query(searchQuery);

    for(const user of searchResults.rows) {
      if(user.picture) {
        const picturePath = path.join(__dirname, ".." ,"students_images" , user.picture);
        try {
          await fs.unlink(picturePath);
          console.log(`Deleted picture for user ${user.application_id}`);
        } catch (err) {
          console.error(`Error deleting picture for user ${user.application_id}:`, err);
        }

      }
    }

    //Now delete the users whose course details are not saved
    const deleteQuery = `
      DELETE FROM registration 
      WHERE application_id NOT IN (SELECT application_id FROM wtc_trainees_details)
    `;

    const deleteResult = await client.query(deleteQuery);

    console.log(`Deleted ${deleteResult.rowCount} users without course details.`);
    return deleteResult.rowCount; // Return the number of deleted users
    
  } catch (error) {
    console.error("Error deleting users without course details:", error);
    throw error;
    
  }
}

export const updateEndate =async (req , res) => {
  const {application_id , training_period} = req.body;
  console.log(req.body)
  if (!application_id || !training_period) {
    return res.status(400).json({ message: "Application ID and training period are required" });
  }

  try {
    const updatedEndDate = await setCompletionDate(application_id, training_period);
    return res.status(200).json(updatedEndDate);
  } catch (error) {
    console.error("Error updating end date:", error);
    return res.status(500).json({ message: "Internal server error", error });
    
  }
}

export const getUsersByTicketRange = async (req , res) => {
  const { startTicketId, endTicketId } = req.body;

  if( !startTicketId || !endTicketId) {
    return res.status(400).json({ message: "Start and end ticket IDs are required" });
  }

  if(startTicketId.split("_")[0] !== endTicketId.split("_")[0]) {
    return res.status(400).json({ message: "Start and end ticket IDs must belong to same trainee description" });
  }

  const prefix = startTicketId.split("_")[0];

  const startTicket = startTicketId.split("_")[1];
  const endTicket = endTicketId.split("_")[1];

  if (isNaN(startTicket) || isNaN(endTicket)) {
    return res.status(400).json({ message: "Invalid ticket ID format" });
  }

  try {
    const query = `
    SELECT * FROM wtc_trainees_details w
    JOIN registration r ON w.application_id = r.application_id
    WHERE 
       split_part(w.ticket_id , '_' , 1) = $1 AND
       CAST(split_part(w.ticket_id , '_' , 2) AS INTEGER) BETWEEN $2 AND $3
    ORDER BY CAST(split_part(w.ticket_id , '_' , 2) AS INTEGER)
    `;

    const values = [prefix , startTicket, endTicket];
    const result = await client.query(query, values);

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "No users found in the specified range" });
    }

    return res.status(200).json({ users: result.rows });
  } catch (error) {
    console.error("Error fetching users by ticket range:", error);
    return res.status(500).json({ message: "Internal server error", error });
    
  }
}