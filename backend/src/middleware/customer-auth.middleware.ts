import type { NextFunction, Request, Response } from 'express';

import { verifyCustomerToken } from '../services/customer.service';

declare global {
  namespace Express {
    interface Request {
      customerId?: string;
    }
  }
}

export function authenticateCustomerRequest(request: Request, response: Response, next: NextFunction): void {
  const authorization = request.header('authorization') || '';
  const token = authorization.startsWith('Bearer ') ? authorization.slice(7) : '';

  if (!token) {
    response.status(401).json({ error: 'Missing auth token' });
    return;
  }

  try {
    const verified = verifyCustomerToken(token);
    request.customerId = verified.customerId;
    next();
  } catch {
    response.status(401).json({ error: 'Invalid auth token' });
  }
}

export function requireCustomerId(request: Request): string {
  if (!request.customerId) {
    throw new Error('Customer context is missing');
  }

  return request.customerId;
}
