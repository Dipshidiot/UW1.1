import {
  customerBillingRecordInputSchema,
  customerBillingRecordSchema,
  type CustomerBillingRecord,
  type CustomerBillingRecordInput,
} from '../models/customer.model';
import { generateId, getCustomerStore, nowIso } from './customer-store.service';

type BillingSummary = {
  totalDue: number;
  totalPaid: number;
  netBalance: number;
  upcomingDueDates: string[];
};

type BillingTrend = {
  utilityType: string;
  averageAmountDue: number;
  averageUsage: number;
};

export function ingestBillingRecord(customerId: string, input: unknown): CustomerBillingRecord {
  const payload: CustomerBillingRecordInput = customerBillingRecordInputSchema.parse(input);

  const record = customerBillingRecordSchema.parse({
    id: generateId('billing'),
    customerId,
    utilityType: payload.utilityType,
    billingPeriodStart: payload.billingPeriodStart,
    billingPeriodEnd: payload.billingPeriodEnd,
    amountDue: payload.amountDue,
    amountPaid: payload.amountPaid,
    usageAmount: payload.usageAmount,
    usageUnit: payload.usageUnit,
    metadata: payload.metadata,
    createdAt: nowIso(),
    updatedAt: nowIso(),
  });

  getCustomerStore().billingRecords.push(record);
  return record;
}

export function calculateBillingSummary(customerId: string): BillingSummary {
  const records = getBillingHistory(customerId);
  const totalDue = records.reduce((sum, record) => sum + record.amountDue, 0);
  const totalPaid = records.reduce((sum, record) => sum + record.amountPaid, 0);

  const upcomingDueDates = records
    .map((record) => record.billingPeriodEnd)
    .sort((a, b) => new Date(a).getTime() - new Date(b).getTime())
    .slice(0, 5);

  return {
    totalDue,
    totalPaid,
    netBalance: totalDue - totalPaid,
    upcomingDueDates,
  };
}

export function getBillingHistory(customerId: string): CustomerBillingRecord[] {
  return getCustomerStore().billingRecords.filter((record) => record.customerId === customerId);
}

export function getBillingTrends(customerId: string): BillingTrend[] {
  const grouped = new Map<string, CustomerBillingRecord[]>();

  for (const record of getBillingHistory(customerId)) {
    const bucket = grouped.get(record.utilityType) || [];
    bucket.push(record);
    grouped.set(record.utilityType, bucket);
  }

  return Array.from(grouped.entries()).map(([utilityType, records]) => ({
    utilityType,
    averageAmountDue: records.length === 0 ? 0 : records.reduce((sum, record) => sum + record.amountDue, 0) / records.length,
    averageUsage: records.length === 0 ? 0 : records.reduce((sum, record) => sum + record.usageAmount, 0) / records.length,
  }));
}
