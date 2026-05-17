import {
  customerUtilityAccountInputSchema,
  customerUtilityAccountSchema,
  type CustomerUtilityAccount,
  type CustomerUtilityAccountInput,
} from '../models/customer.model';
import { generateId, getCustomerStore, nowIso } from './customer-store.service';

export function addUtilityAccount(customerId: string, input: unknown): CustomerUtilityAccount {
  const payload: CustomerUtilityAccountInput = customerUtilityAccountInputSchema.parse(input);
  const utilityAccount = customerUtilityAccountSchema.parse({
    id: generateId('utility'),
    customerId,
    utilityType: payload.utilityType,
    accountNumber: payload.accountNumber,
    providerName: payload.providerName,
    metadata: payload.metadata,
    createdAt: nowIso(),
    updatedAt: nowIso(),
  });

  getCustomerStore().utilityAccounts.push(utilityAccount);
  return utilityAccount;
}

export function updateUtilityAccount(customerId: string, utilityAccountId: string, input: unknown): CustomerUtilityAccount {
  const payload: Partial<CustomerUtilityAccountInput> = customerUtilityAccountInputSchema.partial().parse(input);
  const store = getCustomerStore();
  const existing = store.utilityAccounts.find((entry) => entry.id === utilityAccountId && entry.customerId === customerId);

  if (!existing) {
    throw new Error('Utility account not found');
  }

  const next = customerUtilityAccountSchema.parse({
    ...existing,
    ...payload,
    metadata: {
      ...existing.metadata,
      ...(payload.metadata || {}),
    },
    updatedAt: nowIso(),
  });

  const index = store.utilityAccounts.findIndex((entry) => entry.id === utilityAccountId);
  store.utilityAccounts[index] = next;
  return next;
}

export function removeUtilityAccount(customerId: string, utilityAccountId: string): void {
  const store = getCustomerStore();
  store.utilityAccounts = store.utilityAccounts.filter(
    (entry) => !(entry.id === utilityAccountId && entry.customerId === customerId),
  );
}

export function getUtilityAccounts(customerId: string): CustomerUtilityAccount[] {
  return getCustomerStore().utilityAccounts.filter((entry) => entry.customerId === customerId);
}
