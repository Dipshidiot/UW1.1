import { z } from 'zod';

export const nonEmptyStringSchema = z.string().min(1);

export function asOptionalNumber(value: unknown): number | undefined {
  if (typeof value === 'number' && Number.isFinite(value)) {
    return value;
  }

  return undefined;
}
