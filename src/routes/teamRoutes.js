import { Router } from 'express';
import { registerTeam, getLeaderboard } from '../controllers/teamController.js';

const router = Router();

router.post('/register', registerTeam);
router.get('/leaderboard', getLeaderboard);

export default router;