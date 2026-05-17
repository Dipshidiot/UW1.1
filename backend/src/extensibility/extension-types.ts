import { z } from 'zod';

import { RuleCategory, RuleSeverity } from '../behavioral/rule-types';

export enum ExtensionCategory {
  Slice = 'slice',
  Engine = 'engine',
  Rule = 'rule',
  Analytics = 'analytics',
}

export type ExtensionVersion = string;

export const semverPattern = /^\d+\.\d+\.\d+$/;

export const extensionVersionSchema = z.string().regex(semverPattern, 'Extension version must use semantic versioning (x.y.z)');

export const extensionCategorySchema = z.nativeEnum(ExtensionCategory);

export const extensionCompatibilitySchema = z.object({
  minEngineVersion: extensionVersionSchema,
  minRuntimeVersion: extensionVersionSchema,
  compatibleEngineVersions: z.array(extensionVersionSchema).default([]),
  compatibleRuntimeVersions: z.array(extensionVersionSchema).default([]),
});

export const extensionMetadataSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  category: extensionCategorySchema,
  version: extensionVersionSchema,
  compatibility: extensionCompatibilitySchema,
  description: z.string().optional(),
});

export type ExtensionMetadata = z.infer<typeof extensionMetadataSchema>;
export type ExtensionCategoryValue = z.infer<typeof extensionCategorySchema>;

export const sliceExtensionSchema = z.object({
  metadata: extensionMetadataSchema.extend({ category: z.literal(ExtensionCategory.Slice) }),
  stateShape: z.record(z.unknown()),
  updateRules: z.array(z.string()),
  invariants: z.array(z.string()),
  overrides: z.array(z.string()).default([]),
});

export const engineExtensionSchema = z.object({
  metadata: extensionMetadataSchema.extend({ category: z.literal(ExtensionCategory.Engine) }),
  stateShape: z.record(z.unknown()),
  lifecycleHooks: z.array(z.string()),
  initializationRules: z.array(z.string()),
  dependencies: z.array(z.string()),
  invariants: z.array(z.string()),
});

export const ruleExtensionSchema = z.object({
  metadata: extensionMetadataSchema.extend({ category: z.literal(ExtensionCategory.Rule) }),
  category: z.nativeEnum(RuleCategory),
  severity: z.nativeEnum(RuleSeverity),
  inputShape: z.record(z.unknown()),
  outputShape: z.record(z.unknown()),
  deterministic: z.literal(true),
  dependencies: z.array(z.string()),
  invariants: z.array(z.string()),
});

export const analyticsExtensionSchema = z.object({
  metadata: extensionMetadataSchema.extend({ category: z.literal(ExtensionCategory.Analytics) }),
  inputShape: z.record(z.unknown()),
  outputShape: z.record(z.unknown()),
  dependencies: z.array(z.string()),
  readOnlySlices: z.array(z.string()),
  invariants: z.array(z.string()),
});

export type SliceExtension = z.infer<typeof sliceExtensionSchema>;
export type EngineExtension = z.infer<typeof engineExtensionSchema>;
export type RuleExtension = z.infer<typeof ruleExtensionSchema>;
export type AnalyticsExtension = z.infer<typeof analyticsExtensionSchema>;

export type AnyExtension = SliceExtension | EngineExtension | RuleExtension | AnalyticsExtension;

export interface ExtensionValidationResult<T extends AnyExtension = AnyExtension> {
  valid: boolean;
  errors: string[];
  extension?: T;
  extensionId: string;
  category: ExtensionCategory;
}

export const extensionValidationResultSchema = z.object({
  valid: z.boolean(),
  errors: z.array(z.string()),
  extensionId: z.string(),
  category: extensionCategorySchema,
});
