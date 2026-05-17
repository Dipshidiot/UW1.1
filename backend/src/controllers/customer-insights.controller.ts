import type { Request, Response } from 'express';

import { requireCustomerId } from '../middleware/customer-auth.middleware';
import { generateInsights, getInsightHistory, getInsights } from '../services/customer-insights.service';

export function getCustomerInsightsController(request: Request, response: Response): void {
  try {
    const customerId = requireCustomerId(request);
    generateInsights(customerId);
    response.status(200).json(getInsights(customerId));
  } catch {
    response.status(500).json({ error: 'Internal server error' });
  }
}

export function getCustomerInsightHistoryController(request: Request, response: Response): void {
  try {
    const customerId = requireCustomerId(request);
    response.status(200).json(getInsightHistory(customerId));
  } catch {
    response.status(500).json({ error: 'Internal server error' });
  }
}
