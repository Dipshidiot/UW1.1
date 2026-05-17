import { Router } from 'express';

import {
  getBuyerController,
  postBuyerOnboardingController,
  postBuyerPreferencesController,
} from '../../controllers/buyer.controller';

export const buyerRouter = Router();

buyerRouter.get('/', getBuyerController);
buyerRouter.post('/onboarding', postBuyerOnboardingController);
buyerRouter.post('/preferences', postBuyerPreferencesController);
