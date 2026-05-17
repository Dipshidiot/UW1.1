import {
  ExtensionCategory,
  type AnyExtension,
  type ExtensionValidationResult,
} from '../extension-types';
import { validateAnalyticsExtension } from './analytics.validator';
import { validateEngineExtension } from './engine.validator';
import { validateRuleExtension } from './rule.validator';
import { validateSliceExtension } from './slice.validator';
import { assertCompatibleVersion } from '../constraints';

export function validateExtension(extension: unknown): ExtensionValidationResult<AnyExtension> {
  if (extension === null || typeof extension !== 'object') {
    return {
      valid: false,
      errors: ['Extension must be an object.'],
      extensionId: 'unknown',
      category: ExtensionCategory.Slice,
    };
  }

  const candidate = extension as { metadata?: { category?: ExtensionCategory; id?: string } };
  const category = candidate.metadata?.category;

  if (!category) {
    return {
      valid: false,
      errors: ['Extension metadata.category is required.'],
      extensionId: candidate.metadata?.id ?? 'unknown',
      category: ExtensionCategory.Slice,
    };
  }

  let result: ExtensionValidationResult<AnyExtension>;

  switch (category) {
    case ExtensionCategory.Slice:
      result = validateSliceExtension(extension);
      break;
    case ExtensionCategory.Engine:
      result = validateEngineExtension(extension);
      break;
    case ExtensionCategory.Rule:
      result = validateRuleExtension(extension);
      break;
    case ExtensionCategory.Analytics:
      result = validateAnalyticsExtension(extension);
      break;
    default:
      return {
        valid: false,
        errors: [`Unsupported extension category: ${String(category)}`],
        extensionId: candidate.metadata?.id ?? 'unknown',
        category: ExtensionCategory.Slice,
      };
  }

  if (result.valid && result.extension) {
    assertCompatibleVersion(result.extension);
  }

  return result;
}
