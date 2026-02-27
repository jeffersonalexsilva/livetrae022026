import { Router } from 'express';
import { getConsumptionController } from '../controllers/consumptionController';

const router = Router();

router.get('/:accountId', getConsumptionController);

export default router;
