import type {
  Customer,
  CustomerBillingRecord,
  CustomerInsight,
  CustomerNotification,
  CustomerPreference,
  CustomerPuffletState,
  CustomerRewardState,
  CustomerStreakState,
  CustomerUsageLog,
  CustomerUtilityAccount,
} from '../models/customer.model';

type CustomerStore = {
  customers: Customer[];
  utilityAccounts: CustomerUtilityAccount[];
  billingRecords: CustomerBillingRecord[];
  usageLogs: CustomerUsageLog[];
  insights: CustomerInsight[];
  notifications: CustomerNotification[];
  preferences: CustomerPreference[];
  streakStates: CustomerStreakState[];
  puffletStates: CustomerPuffletState[];
  rewardStates: CustomerRewardState[];
};

const store: CustomerStore = {
  customers: [],
  utilityAccounts: [],
  billingRecords: [],
  usageLogs: [],
  insights: [],
  notifications: [],
  preferences: [],
  streakStates: [],
  puffletStates: [],
  rewardStates: [],
};

export function getCustomerStore(): CustomerStore {
  return store;
}

export function generateId(prefix: string): string {
  return `${prefix}_${Math.random().toString(36).slice(2, 10)}${Date.now().toString(36)}`;
}

export function nowIso(): string {
  return new Date().toISOString();
}
