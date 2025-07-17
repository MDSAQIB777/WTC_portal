                                     /**Routes for Attendence management */
/*By Ayush Pal */
import express from 'express';
import { attendenceSave, monthPrefill} from '../controllers/attendencecontroller.js';

const router = express.Router();
router.get('/monthPrefill', monthPrefill);
router.post('/attendencesave', attendenceSave);


export default router;