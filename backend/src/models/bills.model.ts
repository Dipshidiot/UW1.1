import { z } from 'zod';

export const billTypeSchema = z.enum(['electricity', 'water', 'gas', 'internet', 'waste', 'other']);

export const billLogInputSchema = z.object({
  billType: billTypeSchema,
  amount: z.number().optional(),
  timestamp: z.string().optional(),
});

export const billLogSchema = z.object({
  billType: billTypeSchema,
  amount: z.number().nullable(),
  timestamp: z.string(),
  month: z.number(),
  year: z.number(),
});

export const billsStateSchema = z.object({
  enabledBills: z.array(billTypeSchema),
  billHistory: z.array(billLogSchema),
  lastLoggedPerBill: z.record(z.string()),
  monthlyStatus: z.record(z.boolean()),
});

export type BillLogInput = z.infer<typeof billLogInputSchema>;
export type BillLog = z.infer<typeof billLogSchema>;
export type BillsState = z.infer<typeof billsStateSchema>;
