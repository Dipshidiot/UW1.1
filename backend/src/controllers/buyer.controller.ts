import type { Request, Response } from 'express';
import { ZodError } from 'zod';

import { completeOnboardingService, getBuyerProfileService, updateBuyerPreferencesService } from '../services/buyer.service';

export function getBuyerController(_request: Request, response: Response): void {
  try {
    const buyer = getBuyerProfileService();
    response.status(200).json(buyer);
  } catch (error) {
    handleControllerError(response, error);
  }
}

export function postBuyerOnboardingController(request: Request, response: Response): void {
  try {
    const buyer = completeOnboardingService(request.body);
    response.status(200).json(buyer);
  } catch (error) {
    handleControllerError(response, error);
  }
}

export function postBuyerPreferencesController(request: Request, response: Response): void {
  try {
    const buyer = updateBuyerPreferencesService(request.body);
    response.status(200).json(buyer);
  } catch (error) {
    handleControllerError(response, error);
  }
}

function handleControllerError(response: Response, error: unknown): void {
  if (error instanceof ZodError) {
    response.status(400).json({ error: 'Validation failed', details: error.issues });
    return;
  }

  response.status(500).json({ error: 'Internal server error' });
}
