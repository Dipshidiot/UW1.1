import { Router } from 'express';

import { getEngagementController, postEngagementLogController } from '../../controllers/engagement.controller';

export const engagementRouter = Router();

engagementRouter.post('/log', postEngagementLogController);
engagementRouter.get('/', getEngagementController);
