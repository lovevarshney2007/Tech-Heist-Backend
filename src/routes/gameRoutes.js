import { Router } from 'express';
import { submitAnswer } from '../controllers/gameController.js';

const router = Router();

router.post('/submit', submitAnswer);

export default router;