import type { Request, Response } from 'express';
import { ZodError } from 'zod';

import { getEngagementStateService, logEngagementService } from '../services/engagement.service';

export function postEngagementLogController(request: Request, response: Response): void {
  try {
    const engagementState = logEngagementService(request.body);
    response.status(200).json(engagementState);
  } catch (error) {
    handleControllerError(response, error);
  }
}

export function getEngagementController(_request: Request, response: Response): void {
  try {
    const engagementState = getEngagementStateService();
    response.status(200).json(engagementState);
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
