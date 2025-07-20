                          /*Setting up of routes and others in app.js */

/*Base setup by Ayush Pal */
/*Updated by Aditya Kant Kushwaha */

import dotenv from 'dotenv';
dotenv.config();
import express from "express";
import cors from 'cors';
import cookieParser from 'cookie-parser'; 
import {fileURLToPath} from 'url'
/*Importing of Routes form ./routes */
import userRoutes from './routes/user.js';
import traineeRoutes from './routes/trainee.js';
import attendenceRoute from './routes/attendence.js';
import { updateStatuses } from './services/Status.js';
import path from 'path';
import { deleteUsersWithoutCourseDetails } from './controllers/usercontroller.js';

/*Setting of express */
const app = express();
app.use(express.json());
app.use(cookieParser());
app.use(cors());

//Used for image serving
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


/*Function for automatically of status of trainee once server starts (pending,completed ongoing) */
(async () => {
  await updateStatuses();
  await deleteUsersWithoutCourseDetails(); 
})();

//Serve student photo during id or certificate generation
app.use('/students_images' , 
  express.static(path.join(__dirname , 'students_images'))
)
//Define static routes
app.use('/users', userRoutes);
app.use('/trainee',traineeRoutes);
app.use('/attendence', attendenceRoute);

//information about port
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
