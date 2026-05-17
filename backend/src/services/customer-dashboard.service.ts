import { getBillingHistory, calculateBillingSummary, getBillingTrends } from './customer-billing.service';
import { getInsightHistory, getInsights, generateInsights } from './customer-insights.service';
import { getNotifications } from './customer-notification.service';
import { getPuffletState } from './customer-pufflet.service';
import { getStreakState } from './customer-streak.service';
import { getUsageHistory, getUsageTrends } from './customer-usage.service';

type DashboardSummary = {
  currentStreak: number;
  currentPuffletState: string;
  latestInsights: ReturnType<typeof getInsights>;
  latestUsage: ReturnType<typeof getUsageHistory>;
  latestBilling: ReturnType<typeof getBillingHistory>;
  upcomingDueDates: string[];
  notifications: ReturnType<typeof getNotifications>;
  trends: {
    billing: ReturnType<typeof getBillingTrends>;
    usage: ReturnType<typeof getUsageTrends>;
  };
  anomalies: {
    highBalance: boolean;
    noRecentUsage: boolean;
  };
  recommendations: string[];
};

export function getDashboardSummary(customerId: string): DashboardSummary {
  generateInsights(customerId);

  const streak = getStreakState(customerId);
  const pufflet = getPuffletState(customerId);
  const latestInsights = getInsights(customerId).slice(0, 5);
  const latestUsage = getUsageHistory(customerId).slice(0, 5);
  const latestBilling = getBillingHistory(customerId).slice(0, 5);
  const notifications = getNotifications(customerId).slice(0, 10);
  const billingSummary = calculateBillingSummary(customerId);
  const billingTrends = getBillingTrends(customerId);
  const usageTrends = getUsageTrends(customerId);
  const insightHistory = getInsightHistory(customerId);

  const highBalance = billingSummary.netBalance > 100;
  const noRecentUsage = latestUsage.length === 0;

  const recommendations: string[] = [];
  if (highBalance) {
    recommendations.push('Review outstanding bills and schedule payment reminders.');
  }

  if (noRecentUsage) {
    recommendations.push('Log recent utility usage to improve tracking accuracy.');
  }

  if (insightHistory.length === 0) {
    recommendations.push('Connect billing and usage data to unlock personalized insights.');
  }

  return {
    currentStreak: streak.currentStreak,
    currentPuffletState: pufflet.lifecycleState,
    latestInsights,
    latestUsage,
    latestBilling,
    upcomingDueDates: billingSummary.upcomingDueDates,
    notifications,
    trends: {
      billing: billingTrends,
      usage: usageTrends,
    },
    anomalies: {
      highBalance,
      noRecentUsage,
    },
    recommendations,
  };
}
