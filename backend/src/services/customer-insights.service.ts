import { customerInsightSchema, type CustomerInsight } from '../models/customer.model';
import { generateId, getCustomerStore, nowIso } from './customer-store.service';
import { getUsageSummary } from './customer-usage.service';
import { calculateBillingSummary } from './customer-billing.service';

export function generateInsights(customerId: string): CustomerInsight[] {
  const usage = getUsageSummary(customerId);
  const billing = calculateBillingSummary(customerId);

  const generated: CustomerInsight[] = [];

  if (billing.netBalance > 0) {
    generated.push(
      storeInsight(customerId, {
        insightType: 'billing_balance',
        insightText: `You have an outstanding balance of ${billing.netBalance.toFixed(2)}.`,
        severity: billing.netBalance > 100 ? 'high' : 'medium',
        metadata: { netBalance: billing.netBalance },
      }),
    );
  }

  if (usage.totalUsage > 0) {
    generated.push(
      storeInsight(customerId, {
        insightType: 'usage_activity',
        insightText: `Total tracked usage is ${usage.totalUsage.toFixed(2)} units.`,
        severity: 'low',
        metadata: { totalUsage: usage.totalUsage },
      }),
    );
  }

  return generated;
}

export function storeInsight(
  customerId: string,
  input: Omit<CustomerInsight, 'id' | 'customerId' | 'createdAt'>,
): CustomerInsight {
  const insight = customerInsightSchema.parse({
    id: generateId('insight'),
    customerId,
    insightType: input.insightType,
    insightText: input.insightText,
    severity: input.severity,
    metadata: input.metadata,
    createdAt: nowIso(),
  });

  getCustomerStore().insights.push(insight);
  return insight;
}

export function getInsights(customerId: string): CustomerInsight[] {
  return getCustomerStore().insights
    .filter((entry) => entry.customerId === customerId)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 10);
}

export function getInsightHistory(customerId: string): CustomerInsight[] {
  return getCustomerStore().insights
    .filter((entry) => entry.customerId === customerId)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}
