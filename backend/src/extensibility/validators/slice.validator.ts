import { sliceExtensionSchema, type ExtensionValidationResult, type SliceExtension, ExtensionCategory } from '../extension-types';

export function validateSliceExtension(extension: unknown): ExtensionValidationResult<SliceExtension> {
  const parsed = sliceExtensionSchema.safeParse(extension);

  if (!parsed.success) {
    return buildFailure('unknown', parsed.error.issues.map((issue) => issue.message));
  }

  const errors: string[] = [];

  if (parsed.data.updateRules.length === 0) {
    errors.push('Slice extensions must declare at least one update rule.');
  }

  if (parsed.data.invariants.length === 0) {
    errors.push('Slice extensions must declare at least one invariant.');
  }

  if (parsed.data.overrides.length > 0) {
    errors.push('Slice extensions may not override another slice state shape.');
  }

  return errors.length > 0 ? buildFailure(parsed.data.metadata.id, errors, parsed.data) : buildSuccess(parsed.data);
}

function buildSuccess(extension: SliceExtension): ExtensionValidationResult<SliceExtension> {
  return {
    valid: true,
    errors: [],
    extension,
    extensionId: extension.metadata.id,
    category: ExtensionCategory.Slice,
  };
}

function buildFailure(extensionId: string, errors: string[], extension?: SliceExtension): ExtensionValidationResult<SliceExtension> {
  return {
    valid: false,
    errors,
    extension,
    extensionId,
    category: ExtensionCategory.Slice,
  };
}
