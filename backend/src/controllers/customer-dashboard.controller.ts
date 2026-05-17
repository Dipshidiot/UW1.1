import type { Request, Response } from 'express';

import { requireCustomerId } from '../middleware/customer-auth.middleware';
import { getDashboardSummary } from '../services/customer-dashboard.service';

export function getCustomerDashboardSummaryController(request: Request, response: Response): void {
  try {
    const customerId = requireCustomerId(request);
    response.status(200).json(getDashboardSummary(customerId));
  } catch {
    response.status(500).json({ error: 'Internal server error' });
  }
}
