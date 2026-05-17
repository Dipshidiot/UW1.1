import { analyticsExtensionSchema, type AnalyticsExtension, type ExtensionValidationResult, ExtensionCategory } from '../extension-types';

export function validateAnalyticsExtension(extension: unknown): ExtensionValidationResult<AnalyticsExtension> {
  const parsed = analyticsExtensionSchema.safeParse(extension);

  if (!parsed.success) {
    return buildFailure('unknown', parsed.error.issues.map((issue) => issue.message));
  }

  const errors: string[] = [];

  if (parsed.data.dependencies.length === 0) {
    errors.push('Analytics extensions must declare dependencies or an explicit empty list.');
  }

  if (parsed.data.readOnlySlices.length === 0) {
    errors.push('Analytics extensions must declare read-only slice access.');
  }

  if (parsed.data.invariants.length === 0) {
    errors.push('Analytics extensions must declare at least one invariant.');
  }

  return errors.length > 0 ? buildFailure(parsed.data.metadata.id, errors, parsed.data) : buildSuccess(parsed.data);
}

function buildSuccess(extension: AnalyticsExtension): ExtensionValidationResult<AnalyticsExtension> {
  return {
    valid: true,
    errors: [],
    extension,
    extensionId: extension.metadata.id,
    category: ExtensionCategory.Analytics,
  };
}

function buildFailure(extensionId: string, errors: string[], extension?: AnalyticsExtension): ExtensionValidationResult<AnalyticsExtension> {
  return {
    valid: false,
    errors,
    extension,
    extensionId,
    category: ExtensionCategory.Analytics,
  };
}
