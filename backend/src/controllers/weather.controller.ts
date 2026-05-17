import type { Request, Response } from 'express';
import { ZodError } from 'zod';

import { getWeatherStateService, logWeatherService } from '../services/companion.service';

export function getWeatherController(_request: Request, response: Response): void {
  try {
    response.status(200).json(getWeatherStateService());
  } catch (error) {
    handleControllerError(response, error);
  }
}

export function postWeatherLogController(request: Request, response: Response): void {
  try {
    response.status(200).json(logWeatherService(request.body));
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
