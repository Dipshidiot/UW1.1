import type { Request, Response } from 'express';
import { ZodError } from 'zod';

import { getUsageStateService, logUsageService } from '../services/usage.service';

export function postUsageLogController(request: Request, response: Response): void {
  try {
    const usageState = logUsageService(request.body);
    response.status(200).json(usageState);
  } catch (error) {
    handleControllerError(response, error);
  }
}

export function getUsageController(_request: Request, response: Response): void {
  try {
    const usageState = getUsageStateService();
    response.status(200).json(usageState);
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
