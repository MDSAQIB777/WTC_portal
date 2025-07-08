                    /*Implementaion of unique id for backend intial development phase */
/*Base setup by Ayush Pal */
/*Same logic is being used in frontend and already generated there */
import { v4 as uuidv4 } from 'uuid'; 

export const generateTicketId = (first) => {
    const randomPart = uuidv4().replace(/-/g, '').substring(0, 5);
    return `${first}_${randomPart}`; // Prefix with "ticket_"
  };


