                                /*Routes for Trainee further details */
/*By Ayush Pal */

import express from 'express';
import {  traineedetail,filterTrainee, updateTraineeStatus,details, traineeid, td, updaterecords } from '../controllers/traineecontroller.js';

const router = express.Router();

router.post('/traineedetail',traineedetail);
router.get('/filter-trainees',filterTrainee);
router.get('/details',details);
router.get('/traineeid', traineeid);
router.get('/td',td)
router.post('/update-trainee-statuses', updateTraineeStatus)
router.get('/recordupdate',updaterecords)
export default router;
