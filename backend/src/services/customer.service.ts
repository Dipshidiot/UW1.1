import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

import {
  customerPreferenceSchema,
  customerSchema,
  customerStreakStateSchema,
  customerPuffletStateSchema,
  customerRewardStateSchema,
  loginCustomerInputSchema,
  registerCustomerInputSchema,
  updateCustomerProfileInputSchema,
  type Customer,
  type CustomerPreference,
  type LoginCustomerInput,
  type RegisterCustomerInput,
  type UpdateCustomerProfileInput,
} from '../models/customer.model';
import { generateId, getCustomerStore, nowIso } from './customer-store.service';

const jwtSecret = process.env.CUSTOMER_JWT_SECRET || 'utilitieswatch-local-secret';

export function createCustomer(input: unknown): { customer: Omit<Customer, 'passwordHash'>; token: string } {
  const payload: RegisterCustomerInput = registerCustomerInputSchema.parse(input);
  const store = getCustomerStore();

  if (store.customers.some((customer) => customer.email === payload.email.toLowerCase())) {
    throw new Error('Customer already exists');
  }

  const customerId = generateId('customer');
  const puffletStateId = generateId('pufflet');
  const streakStateId = generateId('streak');
  const timestamp = nowIso();
  const passwordHash = bcrypt.hashSync(payload.password, 10);

  const customer = customerSchema.parse({
    id: customerId,
    email: payload.email.toLowerCase(),
    passwordHash,
    createdAt: timestamp,
    updatedAt: timestamp,
    onboardingStatus: 'NOT_STARTED',
    preferences: {},
    puffletStateId,
    streakStateId,
  });

  store.customers.push(customer);

  store.preferences.push(
    customerPreferenceSchema.parse({
      id: generateId('preference'),
      customerId,
      theme: 'default',
      notificationsEnabled: true,
      preferredUnits: 'imperial',
      preferredPuffletShape: 'cloud',
      metadata: {},
    }),
  );

  store.streakStates.push(
    customerStreakStateSchema.parse({
      id: streakStateId,
      customerId,
      status: 'RESET',
      currentStreak: 0,
      bestStreak: 0,
      lastActivityAt: null,
      updatedAt: timestamp,
    }),
  );

  store.puffletStates.push(
    customerPuffletStateSchema.parse({
      id: puffletStateId,
      customerId,
      shape: 'cloud',
      cosmetics: [],
      emotion: 'calm',
      progressionLevel: 1,
      lifecycleState: 'IDLE',
      updatedAt: timestamp,
    }),
  );

  store.rewardStates.push(
    customerRewardStateSchema.parse({
      customerId,
      points: 0,
      unlockedRewards: [],
      updatedAt: timestamp,
    }),
  );

  const token = jwt.sign({ customerId }, jwtSecret, { expiresIn: '7d' });
  return { customer: sanitizeCustomer(customer), token };
}

export function authenticateCustomer(input: unknown): { customer: Omit<Customer, 'passwordHash'>; token: string } {
  const payload: LoginCustomerInput = loginCustomerInputSchema.parse(input);
  const store = getCustomerStore();

  const customer = store.customers.find((entry) => entry.email === payload.email.toLowerCase());
  if (!customer || !bcrypt.compareSync(payload.password, customer.passwordHash)) {
    throw new Error('Invalid credentials');
  }

  const token = jwt.sign({ customerId: customer.id }, jwtSecret, { expiresIn: '7d' });
  return { customer: sanitizeCustomer(customer), token };
}

export function updateCustomer(customerId: string, input: unknown): Omit<Customer, 'passwordHash'> {
  const payload: UpdateCustomerProfileInput = updateCustomerProfileInputSchema.parse(input);
  const store = getCustomerStore();

  const customer = requireCustomer(customerId);
  customer.updatedAt = nowIso();

  if (payload.onboardingStatus) {
    customer.onboardingStatus = payload.onboardingStatus;
  }

  if (payload.preferences) {
    customer.preferences = payload.preferences;
  }

  const index = store.customers.findIndex((entry) => entry.id === customerId);
  store.customers[index] = customerSchema.parse(customer);
  return sanitizeCustomer(store.customers[index]);
}

export function deleteCustomer(customerId: string): void {
  const store = getCustomerStore();
  store.customers = store.customers.filter((entry) => entry.id !== customerId);
  store.preferences = store.preferences.filter((entry) => entry.customerId !== customerId);
  store.utilityAccounts = store.utilityAccounts.filter((entry) => entry.customerId !== customerId);
  store.billingRecords = store.billingRecords.filter((entry) => entry.customerId !== customerId);
  store.usageLogs = store.usageLogs.filter((entry) => entry.customerId !== customerId);
  store.insights = store.insights.filter((entry) => entry.customerId !== customerId);
  store.notifications = store.notifications.filter((entry) => entry.customerId !== customerId);
  store.puffletStates = store.puffletStates.filter((entry) => entry.customerId !== customerId);
  store.streakStates = store.streakStates.filter((entry) => entry.customerId !== customerId);
  store.rewardStates = store.rewardStates.filter((entry) => entry.customerId !== customerId);
}

export function getCustomerProfile(customerId: string): { customer: Omit<Customer, 'passwordHash'>; preferences: CustomerPreference | null } {
  const customer = requireCustomer(customerId);
  const preferences = getCustomerStore().preferences.find((entry) => entry.customerId === customerId) || null;
  return {
    customer: sanitizeCustomer(customer),
    preferences,
  };
}

export function updatePreferences(customerId: string, input: Partial<CustomerPreference>): CustomerPreference {
  const store = getCustomerStore();
  const existing = store.preferences.find((entry) => entry.customerId === customerId);

  if (!existing) {
    throw new Error('Customer preferences not found');
  }

  const next = customerPreferenceSchema.parse({
    ...existing,
    ...input,
    metadata: {
      ...existing.metadata,
      ...(input.metadata || {}),
    },
  });

  const index = store.preferences.findIndex((entry) => entry.customerId === customerId);
  store.preferences[index] = next;
  return next;
}

export function getPreferences(customerId: string): CustomerPreference {
  const preference = getCustomerStore().preferences.find((entry) => entry.customerId === customerId);
  if (!preference) {
    throw new Error('Customer preferences not found');
  }

  return preference;
}

export function verifyCustomerToken(token: string): { customerId: string } {
  const decoded = jwt.verify(token, jwtSecret) as { customerId?: string };
  if (!decoded.customerId) {
    throw new Error('Invalid token');
  }

  return { customerId: decoded.customerId };
}

function requireCustomer(customerId: string): Customer {
  const customer = getCustomerStore().customers.find((entry) => entry.id === customerId);
  if (!customer) {
    throw new Error('Customer not found');
  }

  return customer;
}

function sanitizeCustomer(customer: Customer): Omit<Customer, 'passwordHash'> {
  const { passwordHash: _passwordHash, ...sanitized } = customer;
  return sanitized;
}
