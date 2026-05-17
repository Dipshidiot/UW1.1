import {
  ExtensionCategory,
  type AnalyticsExtension,
  type AnyExtension,
  type EngineExtension,
  type RuleExtension,
  type SliceExtension,
} from './extension-types';
import { validateAnalyticsExtension } from './validators/analytics.validator';
import { validateEngineExtension } from './validators/engine.validator';
import { validateRuleExtension } from './validators/rule.validator';
import { validateSliceExtension } from './validators/slice.validator';

export const CURRENT_RUNTIME_VERSION = '1.0.0';
export const CURRENT_ENGINE_VERSION = '1.0.0';

export function assertValidSliceExtension(extension: unknown): SliceExtension {
  const result = validateSliceExtension(extension);
  if (!result.valid || !result.extension) {
    throw new Error(formatValidationError('slice', result.errors));
  }

  assertCompatibleVersion(result.extension);
  assertNoForbiddenOverrides(result.extension);
  return result.extension;
}

export function assertValidEngineExtension(extension: unknown): EngineExtension {
  const result = validateEngineExtension(extension);
  if (!result.valid || !result.extension) {
    throw new Error(formatValidationError('engine', result.errors));
  }

  assertCompatibleVersion(result.extension);
  return result.extension;
}

export function assertValidRuleExtension(extension: unknown): RuleExtension {
  const result = validateRuleExtension(extension);
  if (!result.valid || !result.extension) {
    throw new Error(formatValidationError('rule', result.errors));
  }

  assertCompatibleVersion(result.extension);
  return result.extension;
}

export function assertValidAnalyticsExtension(extension: unknown): AnalyticsExtension {
  const result = validateAnalyticsExtension(extension);
  if (!result.valid || !result.extension) {
    throw new Error(formatValidationError('analytics', result.errors));
  }

  assertCompatibleVersion(result.extension);
  return result.extension;
}

export function assertCompatibleVersion(extension: AnyExtension): void {
  const metadata = extension.metadata;

  if (compareSemver(CURRENT_ENGINE_VERSION, metadata.compatibility.minEngineVersion) < 0) {
    throw new Error(`Extension ${metadata.id} requires engine version ${metadata.compatibility.minEngineVersion} or higher.`);
  }

  if (compareSemver(CURRENT_RUNTIME_VERSION, metadata.compatibility.minRuntimeVersion) < 0) {
    throw new Error(`Extension ${metadata.id} requires runtime version ${metadata.compatibility.minRuntimeVersion} or higher.`);
  }

  if (metadata.compatibility.compatibleEngineVersions.length > 0 && !metadata.compatibility.compatibleEngineVersions.includes(CURRENT_ENGINE_VERSION)) {
    throw new Error(`Extension ${metadata.id} is not compatible with engine version ${CURRENT_ENGINE_VERSION}.`);
  }

  if (metadata.compatibility.compatibleRuntimeVersions.length > 0 && !metadata.compatibility.compatibleRuntimeVersions.includes(CURRENT_RUNTIME_VERSION)) {
    throw new Error(`Extension ${metadata.id} is not compatible with runtime version ${CURRENT_RUNTIME_VERSION}.`);
  }
}

export function assertNoForbiddenOverrides(extension: SliceExtension): void {
  if (extension.metadata.category !== ExtensionCategory.Slice) {
    throw new Error(`Extension ${extension.metadata.id} is not a slice extension.`);
  }

  if (extension.overrides.length > 0) {
    throw new Error(`Slice extension ${extension.metadata.id} may not override another slice state shape.`);
  }
}

function compareSemver(left: string, right: string): number {
  const leftParts = left.split('.').map(Number);
  const rightParts = right.split('.').map(Number);

  for (let index = 0; index < 3; index += 1) {
    const delta = leftParts[index] - rightParts[index];
    if (delta !== 0) {
      return delta;
    }
  }

  return 0;
}

function formatValidationError(kind: string, errors: string[]): string {
  return `Invalid ${kind} extension: ${errors.join(' | ')}`;
}
