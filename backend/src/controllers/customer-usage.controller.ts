import type { Request, Response } from 'express';
import { ZodError } from 'zod';

import { requireCustomerId } from '../middleware/customer-auth.middleware';
import { getUsageHistory, getUsageSummary, getUsageTrends, logUsage } from '../services/customer-usage.service';
import { updateStreak } from '../services/customer-streak.service';

export function postCustomerUsageController(request: Request, response: Response): void {
  try {
    const customerId = requireCustomerId(request);
    const usage = logUsage(customerId, request.body);
    const streak = updateStreak(customerId);
    response.status(201).json({ usage, streak });
  } catch (error) {
    handleControllerError(response, error);
  }
}

export function getCustomerUsageController(request: Request, response: Response): void {
  try {
    const customerId = requireCustomerId(request);
    response.status(200).json({ history: getUsageHistory(customerId), trends: getUsageTrends(customerId) });
  } catch (error) {
    handleControllerError(response, error);
  }
}

export function getCustomerUsageSummaryController(request: Request, response: Response): void {
  try {
    const customerId = requireCustomerId(request);
    response.status(200).json(getUsageSummary(customerId));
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
