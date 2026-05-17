import { Router } from 'express';

import { getAnomalyController } from '../../controllers/anomaly.controller';

export const anomalyRouter = Router();

anomalyRouter.get('/', getAnomalyController);
