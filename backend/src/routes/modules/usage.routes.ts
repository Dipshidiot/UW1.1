import { Router } from 'express';

import { getUsageController, postUsageLogController } from '../../controllers/usage.controller';

export const usageRouter = Router();

usageRouter.post('/log', postUsageLogController);
usageRouter.get('/', getUsageController);
