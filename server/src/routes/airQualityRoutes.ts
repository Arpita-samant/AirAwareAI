import { Router } from 'express';
import { compareAirQuality, getCurrentAirQuality } from '../controllers/airQualityController.js';

const router = Router();

router.get('/current', getCurrentAirQuality);
router.get('/compare', compareAirQuality);

export default router;
