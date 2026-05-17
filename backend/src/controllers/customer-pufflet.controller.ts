import type { Request, Response } from 'express';
import { ZodError } from 'zod';

import { requireCustomerId } from '../middleware/customer-auth.middleware';
import {
  getPuffletState,
  updatePuffletCosmetics,
  updatePuffletEmotion,
  updatePuffletProgression,
  updatePuffletShape,
} from '../services/customer-pufflet.service';

export function getCustomerPuffletController(request: Request, response: Response): void {
  try {
    response.status(200).json(getPuffletState(requireCustomerId(request)));
  } catch (error) {
    handleControllerError(response, error);
  }
}

export function updateCustomerPuffletShapeController(request: Request, response: Response): void {
  try {
    response.status(200).json(updatePuffletShape(requireCustomerId(request), request.body));
  } catch (error) {
    handleControllerError(response, error);
  }
}

export function updateCustomerPuffletCosmeticsController(request: Request, response: Response): void {
  try {
    response.status(200).json(updatePuffletCosmetics(requireCustomerId(request), request.body));
  } catch (error) {
    handleControllerError(response, error);
  }
}

export function updateCustomerPuffletEmotionController(request: Request, response: Response): void {
  try {
    response.status(200).json(updatePuffletEmotion(requireCustomerId(request), request.body));
  } catch (error) {
    handleControllerError(response, error);
  }
}

export function updateCustomerPuffletProgressionController(request: Request, response: Response): void {
  try {
    response.status(200).json(updatePuffletProgression(requireCustomerId(request), request.body));
  } catch (error) {
    handleControllerError(response, error);
  }
}

function handleControllerError(response: Response, error: unknown): void {
  if (error instanceof ZodError) {
    response.status(400).json({ error: 'Validation failed', details: error.issues });
    return;
  }

  if (error instanceof Error && error.message.includes('not found')) {
    response.status(404).json({ error: error.message });
    return;
  }

  response.status(500).json({ error: 'Internal server error' });
}
