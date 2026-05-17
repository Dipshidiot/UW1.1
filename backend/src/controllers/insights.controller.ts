import type { Request, Response } from 'express';
import { ZodError } from 'zod';

import { getInsightsService } from '../services/insights.service';

export function getInsightsController(_request: Request, response: Response): void {
  try {
    const insights = getInsightsService(true);
    response.status(200).json(insights);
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
