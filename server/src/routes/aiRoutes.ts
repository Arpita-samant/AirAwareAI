import { Router } from 'express';
import { chatAssistant, getAISummary, getDailyPlan } from '../controllers/aiController.js';

const router = Router();

router.post('/summary', getAISummary);
router.post('/daily-plan', getDailyPlan);
router.post('/chat', chatAssistant);

export default router;
