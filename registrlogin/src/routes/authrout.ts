
import  express  from 'express';
import { regUser,loginUser } from '../controller/authcontroller.js';
const router = express.Router();

router.post("/reg",regUser)
router.post("/login",loginUser)

export default router