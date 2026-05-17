import {
  customerUsageLogInputSchema,
  customerUsageLogSchema,
  type CustomerUsageLog,
  type CustomerUsageLogInput,
} from '../models/customer.model';
import { generateId, getCustomerStore } from './customer-store.service';

type UsageSummary = {
  totalUsage: number;
  latestTimestamp: string | null;
};

type UsageTrend = {
  utilityType: string;
  averageValue: number;
};

export function logUsage(customerId: string, input: unknown): CustomerUsageLog {
  const payload: CustomerUsageLogInput = customerUsageLogInputSchema.parse(input);
  const log = customerUsageLogSchema.parse({
    id: generateId('usage'),
    customerId,
    utilityType: payload.utilityType,
    timestamp: payload.timestamp,
    value: payload.value,
    unit: payload.unit,
    metadata: payload.metadata,
  });

  getCustomerStore().usageLogs.push(log);
  return log;
}

export function getUsageHistory(customerId: string): CustomerUsageLog[] {
  return getCustomerStore().usageLogs
    .filter((entry) => entry.customerId === customerId)
    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
}

export function getUsageTrends(customerId: string): UsageTrend[] {
  const grouped = new Map<string, CustomerUsageLog[]>();
  for (const usage of getUsageHistory(customerId)) {
    const list = grouped.get(usage.utilityType) || [];
    list.push(usage);
    grouped.set(usage.utilityType, list);
  }

  return Array.from(grouped.entries()).map(([utilityType, logs]) => ({
    utilityType,
    averageValue: logs.length === 0 ? 0 : logs.reduce((sum, item) => sum + item.value, 0) / logs.length,
  }));
}

export function getUsageSummary(customerId: string): UsageSummary {
  const history = getUsageHistory(customerId);
  return {
    totalUsage: history.reduce((sum, item) => sum + item.value, 0),
    latestTimestamp: history[0]?.timestamp || null,
  };
}
