import type { Request, Response } from 'express';

import { requireCustomerId } from '../middleware/customer-auth.middleware';
import { getNotifications, markAsRead } from '../services/customer-notification.service';

export function getCustomerNotificationsController(request: Request, response: Response): void {
  try {
    const customerId = requireCustomerId(request);
    response.status(200).json(getNotifications(customerId));
  } catch {
    response.status(500).json({ error: 'Internal server error' });
  }
}

export function markCustomerNotificationAsReadController(request: Request, response: Response): void {
  try {
    const customerId = requireCustomerId(request);
    const notificationId = getIdParam(request);
    response.status(200).json(markAsRead(customerId, notificationId));
  } catch (error) {
    if (error instanceof Error && error.message.includes('not found')) {
      response.status(404).json({ error: error.message });
      return;
    }

    response.status(500).json({ error: 'Internal server error' });
  }
}

function getIdParam(request: Request): string {
  const value = request.params.id;
  if (typeof value === 'string') {
    return value;
  }

  throw new Error('Notification id is required');
}
