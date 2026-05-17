import type { Request, Response } from 'express';
import { ZodError } from 'zod';

import { requireCustomerId } from '../middleware/customer-auth.middleware';
import {
  addUtilityAccount,
  getUtilityAccounts,
  removeUtilityAccount,
  updateUtilityAccount,
} from '../services/customer-utility.service';

export function addCustomerUtilityController(request: Request, response: Response): void {
  try {
    const customerId = requireCustomerId(request);
    response.status(201).json(addUtilityAccount(customerId, request.body));
  } catch (error) {
    handleControllerError(response, error);
  }
}

export function updateCustomerUtilityController(request: Request, response: Response): void {
  try {
    const customerId = requireCustomerId(request);
    const utilityId = getIdParam(request);
    response.status(200).json(updateUtilityAccount(customerId, utilityId, request.body));
  } catch (error) {
    handleControllerError(response, error);
  }
}

export function deleteCustomerUtilityController(request: Request, response: Response): void {
  try {
    const customerId = requireCustomerId(request);
    const utilityId = getIdParam(request);
    removeUtilityAccount(customerId, utilityId);
    response.status(204).send();
  } catch (error) {
    handleControllerError(response, error);
  }
}

export function getCustomerUtilityController(request: Request, response: Response): void {
  try {
    const customerId = requireCustomerId(request);
    response.status(200).json(getUtilityAccounts(customerId));
  } catch (error) {
    handleControllerError(response, error);
  }
}

function handleControllerError(response: Response, error: unknown): void {
  if (error instanceof ZodError) {
    response.status(400).json({ error: 'Validation failed', details: error.issues });
    return;
  }

  if (error instanceof Error && error.message.includes('not found')) {
    response.status(404).json({ error: error.message });
    return;
  }

  response.status(500).json({ error: 'Internal server error' });
}

function getIdParam(request: Request): string {
  const value = request.params.id;
  if (typeof value === 'string') {
    return value;
  }

  throw new Error('Utility account id is required');
}
