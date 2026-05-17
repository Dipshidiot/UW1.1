import type { Request, Response } from 'express';
import { ZodError } from 'zod';

import { requireCustomerId } from '../middleware/customer-auth.middleware';
import {
  calculateBillingSummary,
  getBillingHistory,
  getBillingTrends,
  ingestBillingRecord,
} from '../services/customer-billing.service';

export function postCustomerBillingController(request: Request, response: Response): void {
  try {
    const customerId = requireCustomerId(request);
    response.status(201).json(ingestBillingRecord(customerId, request.body));
  } catch (error) {
    handleControllerError(response, error);
  }
}

export function getCustomerBillingController(request: Request, response: Response): void {
  try {
    const customerId = requireCustomerId(request);
    response.status(200).json({ history: getBillingHistory(customerId), trends: getBillingTrends(customerId) });
  } catch (error) {
    handleControllerError(response, error);
  }
}

export function getCustomerBillingSummaryController(request: Request, response: Response): void {
  try {
    const customerId = requireCustomerId(request);
    response.status(200).json(calculateBillingSummary(customerId));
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
