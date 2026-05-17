import { Router } from 'express';

import { getInsightsController } from '../../controllers/insights.controller';

export const insightsRouter = Router();

insightsRouter.get('/', getInsightsController);
