import { Router } from 'express';
import {
  completeChallenge,
  getAllChallenges,
  getChallengeProgress,
  getTodayChallenge,
  getTodayTasks,
} from '../controllers/challengeController.js';

const router = Router();

router.get('/today-tasks', getTodayTasks);
router.get('/today', getTodayChallenge);
router.get('/', getAllChallenges);
router.post('/complete', completeChallenge);
router.get('/progress', getChallengeProgress);

export default router;
