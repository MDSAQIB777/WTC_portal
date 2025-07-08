                                    /*Routes for trainee basic information */

/*By Sahil*/

import express from 'express';
import upload from '../middleware/multer.mw.js';
import {contactDetails, registerStudent } from '../controllers/usercontroller.js';

const router = express.Router();

router.post('/register', upload.single("picture") , registerStudent);
router.post('/updateContactDetails' , contactDetails)

export default router;