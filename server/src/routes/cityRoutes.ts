import { Router } from 'express';
import { searchCities } from '../controllers/airQualityController.js';

const router = Router();

router.get('/search', searchCities);

export default router;
