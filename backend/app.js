                          /*Setting up of routes and others in app.js */

/*Base setup by Ayush Pal */
import dotenv from 'dotenv';
dotenv.config();
import express from "express";
import cors from 'cors';
import cookieParser from 'cookie-parser'; 
/*Importing of Routes form ./routes */
import userRoutes from './routes/user.js';
import traineeRoutes from './routes/trainee.js'
import { updateStatuses } from './services/Status.js';

/*Setting of express */
const app = express();
app.use(express.json());
app.use(cookieParser());
app.use(cors());

/*Function for automatically of status of trainee once server starts (pending,completed ongoing) */
(async () => {
  await updateStatuses();  
})();
//Define static routes
app.use('/users', userRoutes);
app.use('/trainee',traineeRoutes);

//information about port
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
