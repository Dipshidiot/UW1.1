import type { Request, Response } from 'express';
import { ZodError } from 'zod';

import {
  authenticateCustomer,
  createCustomer,
  deleteCustomer,
  getCustomerProfile,
  getPreferences,
  updateCustomer,
  updatePreferences,
} from '../services/customer.service';
import { requireCustomerId } from '../middleware/customer-auth.middleware';

export function registerCustomerController(request: Request, response: Response): void {
  try {
    const result = createCustomer(request.body);
    response.status(201).json(result);
  } catch (error) {
    handleControllerError(response, error);
  }
}

export function loginCustomerController(request: Request, response: Response): void {
  try {
    const result = authenticateCustomer(request.body);
    response.status(200).json(result);
  } catch (error) {
    handleControllerError(response, error);
  }
}

export function getCustomerProfileController(request: Request, response: Response): void {
  try {
    const customerId = requireCustomerId(request);
    response.status(200).json(getCustomerProfile(customerId));
  } catch (error) {
    handleControllerError(response, error);
  }
}

export function updateCustomerProfileController(request: Request, response: Response): void {
  try {
    const customerId = requireCustomerId(request);
    response.status(200).json(updateCustomer(customerId, request.body));
  } catch (error) {
    handleControllerError(response, error);
  }
}

export function deleteCustomerController(request: Request, response: Response): void {
  try {
    const customerId = requireCustomerId(request);
    deleteCustomer(customerId);
    response.status(204).send();
  } catch (error) {
    handleControllerError(response, error);
  }
}

export function getCustomerPreferencesController(request: Request, response: Response): void {
  try {
    const customerId = requireCustomerId(request);
    response.status(200).json(getPreferences(customerId));
  } catch (error) {
    handleControllerError(response, error);
  }
}

export function updateCustomerPreferencesController(request: Request, response: Response): void {
  try {
    const customerId = requireCustomerId(request);
    response.status(200).json(updatePreferences(customerId, request.body));
  } catch (error) {
    handleControllerError(response, error);
  }
}

function handleControllerError(response: Response, error: unknown): void {
  if (error instanceof ZodError) {
    response.status(400).json({ error: 'Validation failed', details: error.issues });
    return;
  }

  if (error instanceof Error) {
    if (error.message === 'Customer already exists') {
      response.status(409).json({ error: error.message });
      return;
    }

    if (error.message === 'Invalid credentials') {
      response.status(401).json({ error: error.message });
      return;
    }

    if (error.message.includes('not found') || error.message.includes('missing')) {
      response.status(404).json({ error: error.message });
      return;
    }
  }

  response.status(500).json({ error: 'Internal server error' });
}
