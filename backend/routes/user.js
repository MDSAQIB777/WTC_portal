                                    /*Routes for trainee basic information */

/*By Sahil*/
/*Updated by Ayush Jindal */
import express from 'express';
import upload from '../middleware/multer.mw.js';
import {contactDetails, deleteUser, getUserByTicketId, getUsersByTicketRange, registerStudent, updateEndate } from '../controllers/usercontroller.js';

const router = express.Router();

router.post('/register', upload.single("picture") , registerStudent);
router.post('/updateContactDetails' , contactDetails);
router.get('/getUserDetails' , getUserByTicketId);
router.delete('/deleteUser', deleteUser)
router.post('/updateEndDate' , updateEndate)
router.get('/getUserDetailsByTicketRange' , getUsersByTicketRange);

export default router;