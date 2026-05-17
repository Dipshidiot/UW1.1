import { ruleExtensionSchema, type ExtensionValidationResult, type RuleExtension, ExtensionCategory } from '../extension-types';

export function validateRuleExtension(extension: unknown): ExtensionValidationResult<RuleExtension> {
  const parsed = ruleExtensionSchema.safeParse(extension);

  if (!parsed.success) {
    return buildFailure('unknown', parsed.error.issues.map((issue) => issue.message));
  }

  const errors: string[] = [];

  if (parsed.data.dependencies.length === 0) {
    errors.push('Rule extensions must declare dependencies or an explicit empty list.');
  }

  if (parsed.data.invariants.length === 0) {
    errors.push('Rule extensions must declare at least one invariant.');
  }

  if (parsed.data.deterministic !== true) {
    errors.push('Rule extensions must be deterministic.');
  }

  return errors.length > 0 ? buildFailure(parsed.data.metadata.id, errors, parsed.data) : buildSuccess(parsed.data);
}

function buildSuccess(extension: RuleExtension): ExtensionValidationResult<RuleExtension> {
  return {
    valid: true,
    errors: [],
    extension,
    extensionId: extension.metadata.id,
    category: ExtensionCategory.Rule,
  };
}

function buildFailure(extensionId: string, errors: string[], extension?: RuleExtension): ExtensionValidationResult<RuleExtension> {
  return {
    valid: false,
    errors,
    extension,
    extensionId,
    category: ExtensionCategory.Rule,
  };
}
