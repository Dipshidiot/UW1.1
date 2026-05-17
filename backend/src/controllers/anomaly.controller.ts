import type { Request, Response } from 'express';
import { ZodError } from 'zod';

import { getAnomalyStateService } from '../services/anomaly.service';

export function getAnomalyController(_request: Request, response: Response): void {
  try {
    const anomalyState = getAnomalyStateService(true);
    response.status(200).json(anomalyState);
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
