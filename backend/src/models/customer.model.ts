import { z } from 'zod';

export const utilityTypeSchema = z.enum(['water', 'electric', 'gas', 'trash', 'internet']);
export type UtilityType = z.infer<typeof utilityTypeSchema>;

export const onboardingStatusSchema = z.enum(['NOT_STARTED', 'IN_PROGRESS', 'COMPLETED']);
export type OnboardingStatus = z.infer<typeof onboardingStatusSchema>;

export const streakStatusSchema = z.enum(['ACTIVE', 'BROKEN', 'RESET']);
export type StreakStatus = z.infer<typeof streakStatusSchema>;

export const puffletLifecycleStateSchema = z.enum(['IDLE', 'PROMPTING', 'REACTING', 'EVOLVING']);
export type PuffletLifecycleState = z.infer<typeof puffletLifecycleStateSchema>;

export const notificationStateSchema = z.enum(['UNREAD', 'READ']);
export type NotificationState = z.infer<typeof notificationStateSchema>;

export const customerSchema = z.object({
  id: z.string(),
  email: z.string().email(),
  passwordHash: z.string(),
  createdAt: z.string(),
  updatedAt: z.string(),
  onboardingStatus: onboardingStatusSchema,
  preferences: z.record(z.unknown()),
  puffletStateId: z.string(),
  streakStateId: z.string(),
});

export const customerUtilityAccountSchema = z.object({
  id: z.string(),
  customerId: z.string(),
  utilityType: utilityTypeSchema,
  accountNumber: z.string(),
  providerName: z.string(),
  metadata: z.record(z.unknown()),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export const customerBillingRecordSchema = z.object({
  id: z.string(),
  customerId: z.string(),
  utilityType: utilityTypeSchema,
  billingPeriodStart: z.string(),
  billingPeriodEnd: z.string(),
  amountDue: z.number(),
  amountPaid: z.number(),
  usageAmount: z.number(),
  usageUnit: z.string(),
  metadata: z.record(z.unknown()),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export const customerUsageLogSchema = z.object({
  id: z.string(),
  customerId: z.string(),
  utilityType: utilityTypeSchema,
  timestamp: z.string(),
  value: z.number(),
  unit: z.string(),
  metadata: z.record(z.unknown()),
});

export const customerInsightSchema = z.object({
  id: z.string(),
  customerId: z.string(),
  insightType: z.string(),
  insightText: z.string(),
  severity: z.enum(['low', 'medium', 'high']),
  metadata: z.record(z.unknown()),
  createdAt: z.string(),
});

export const customerNotificationSchema = z.object({
  id: z.string(),
  customerId: z.string(),
  notificationType: z.string(),
  title: z.string(),
  body: z.string(),
  state: notificationStateSchema,
  createdAt: z.string(),
});

export const customerPreferenceSchema = z.object({
  id: z.string(),
  customerId: z.string(),
  theme: z.string(),
  notificationsEnabled: z.boolean(),
  preferredUnits: z.enum(['imperial', 'metric']),
  preferredPuffletShape: z.string(),
  metadata: z.record(z.unknown()),
});

export const customerStreakStateSchema = z.object({
  id: z.string(),
  customerId: z.string(),
  status: streakStatusSchema,
  currentStreak: z.number().int().min(0),
  bestStreak: z.number().int().min(0),
  lastActivityAt: z.string().nullable(),
  updatedAt: z.string(),
});

export const customerPuffletStateSchema = z.object({
  id: z.string(),
  customerId: z.string(),
  shape: z.string(),
  cosmetics: z.array(z.string()),
  emotion: z.string(),
  progressionLevel: z.number().int().min(1),
  lifecycleState: puffletLifecycleStateSchema,
  updatedAt: z.string(),
});

export const customerRewardStateSchema = z.object({
  customerId: z.string(),
  points: z.number().int().min(0),
  unlockedRewards: z.array(z.string()),
  updatedAt: z.string(),
});

export const registerCustomerInputSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

export const loginCustomerInputSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

export const updateCustomerProfileInputSchema = z.object({
  onboardingStatus: onboardingStatusSchema.optional(),
  preferences: z.record(z.unknown()).optional(),
});

export const customerPreferenceInputSchema = z.object({
  theme: z.string().optional(),
  notificationsEnabled: z.boolean().optional(),
  preferredUnits: z.enum(['imperial', 'metric']).optional(),
  preferredPuffletShape: z.string().optional(),
  metadata: z.record(z.unknown()).optional(),
});

export const customerUtilityAccountInputSchema = z.object({
  utilityType: utilityTypeSchema,
  accountNumber: z.string().min(1),
  providerName: z.string().min(1),
  metadata: z.record(z.unknown()).default({}),
});

export const customerBillingRecordInputSchema = z.object({
  utilityType: utilityTypeSchema,
  billingPeriodStart: z.string(),
  billingPeriodEnd: z.string(),
  amountDue: z.number().min(0),
  amountPaid: z.number().min(0),
  usageAmount: z.number().min(0),
  usageUnit: z.string(),
  metadata: z.record(z.unknown()).default({}),
});

export const customerUsageLogInputSchema = z.object({
  utilityType: utilityTypeSchema,
  timestamp: z.string(),
  value: z.number(),
  unit: z.string(),
  metadata: z.record(z.unknown()).default({}),
});

export const puffletShapeInputSchema = z.object({
  shape: z.string().min(1),
});

export const puffletCosmeticsInputSchema = z.object({
  cosmetics: z.array(z.string()),
});

export const puffletEmotionInputSchema = z.object({
  emotion: z.string().min(1),
});

export const puffletProgressionInputSchema = z.object({
  progressionLevel: z.number().int().min(1),
});

export type Customer = z.infer<typeof customerSchema>;
export type CustomerUtilityAccount = z.infer<typeof customerUtilityAccountSchema>;
export type CustomerBillingRecord = z.infer<typeof customerBillingRecordSchema>;
export type CustomerUsageLog = z.infer<typeof customerUsageLogSchema>;
export type CustomerInsight = z.infer<typeof customerInsightSchema>;
export type CustomerNotification = z.infer<typeof customerNotificationSchema>;
export type CustomerPreference = z.infer<typeof customerPreferenceSchema>;
export type CustomerStreakState = z.infer<typeof customerStreakStateSchema>;
export type CustomerPuffletState = z.infer<typeof customerPuffletStateSchema>;
export type CustomerRewardState = z.infer<typeof customerRewardStateSchema>;

export type RegisterCustomerInput = z.infer<typeof registerCustomerInputSchema>;
export type LoginCustomerInput = z.infer<typeof loginCustomerInputSchema>;
export type UpdateCustomerProfileInput = z.infer<typeof updateCustomerProfileInputSchema>;
export type CustomerPreferenceInput = z.infer<typeof customerPreferenceInputSchema>;
export type CustomerUtilityAccountInput = z.infer<typeof customerUtilityAccountInputSchema>;
export type CustomerBillingRecordInput = z.infer<typeof customerBillingRecordInputSchema>;
export type CustomerUsageLogInput = z.infer<typeof customerUsageLogInputSchema>;
export type PuffletShapeInput = z.infer<typeof puffletShapeInputSchema>;
export type PuffletCosmeticsInput = z.infer<typeof puffletCosmeticsInputSchema>;
export type PuffletEmotionInput = z.infer<typeof puffletEmotionInputSchema>;
export type PuffletProgressionInput = z.infer<typeof puffletProgressionInputSchema>;
