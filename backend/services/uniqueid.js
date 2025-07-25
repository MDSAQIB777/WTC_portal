                    /*Implementaion of unique id for backend intial development phase */
/*Base setup by Ayush Pal */
import client from '../config.js';
import dotenv from 'dotenv';

dotenv.config(); // Load environment variables if not already done

export const generateTicketId = async (prefix) => {
  try {
    // 1. Fetch current count from the database
    const query = `SELECT entry_count FROM records WHERE firstl = $1`;
    const { rows } = await client.query(query, [prefix]);

    // 3. Increment count and format ticket ID
    const currentCount = rows[0].entry_count;
    const newCount = currentCount + 1;
    
    // // 4. (Optional) Update the count in the database
    // await client.query(
    //   `UPDATE records SET entry_count = $1 WHERE firstl = $2`,
    //   [newCount, prefix]
    // );
    console.log(`${prefix}_${newCount}`)
    return `${prefix}_${newCount}`;
    
  } catch (error) {
    console.error('Error generating ticket ID:', error);
    throw error; // Re-throw for calling code to handle
  }
};
