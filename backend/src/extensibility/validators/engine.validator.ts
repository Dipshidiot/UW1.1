import { engineExtensionSchema, type EngineExtension, type ExtensionValidationResult, ExtensionCategory } from '../extension-types';

export function validateEngineExtension(extension: unknown): ExtensionValidationResult<EngineExtension> {
  const parsed = engineExtensionSchema.safeParse(extension);

  if (!parsed.success) {
    return buildFailure('unknown', parsed.error.issues.map((issue) => issue.message));
  }

  const errors: string[] = [];

  if (parsed.data.lifecycleHooks.length === 0) {
    errors.push('Engine extensions must declare lifecycle hooks.');
  }

  if (parsed.data.initializationRules.length === 0) {
    errors.push('Engine extensions must declare initialization rules.');
  }

  if (parsed.data.dependencies.length === 0) {
    errors.push('Engine extensions must declare at least one dependency or an empty dependency list explicitly.');
  }

  if (parsed.data.invariants.length === 0) {
    errors.push('Engine extensions must declare at least one invariant.');
  }

  return errors.length > 0 ? buildFailure(parsed.data.metadata.id, errors, parsed.data) : buildSuccess(parsed.data);
}

function buildSuccess(extension: EngineExtension): ExtensionValidationResult<EngineExtension> {
  return {
    valid: true,
    errors: [],
    extension,
    extensionId: extension.metadata.id,
    category: ExtensionCategory.Engine,
  };
}

function buildFailure(extensionId: string, errors: string[], extension?: EngineExtension): ExtensionValidationResult<EngineExtension> {
  return {
    valid: false,
    errors,
    extension,
    extensionId,
    category: ExtensionCategory.Engine,
  };
}
