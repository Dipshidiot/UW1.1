import type { Request, Response } from 'express';
import { ZodError } from 'zod';

import { getBillsStateService, logBillService } from '../services/companion.service';

export function getBillsController(_request: Request, response: Response): void {
  try {
    response.status(200).json(getBillsStateService());
  } catch (error) {
    handleControllerError(response, error);
  }
}

export function postBillLogController(request: Request, response: Response): void {
  try {
    response.status(200).json(logBillService(request.body));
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
