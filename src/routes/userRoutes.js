// routes/userRoutes.js
import { Router } from 'express';
import { registerUser, getAllUsers } from '../controllers/userController.js';

const router = Router();

// Routes
router.post('/register', registerUser);
router.get('/', getAllUsers);

export default router;
