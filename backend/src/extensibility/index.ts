import { registerExtension, getExtensions, getExtensionsByCategory, validateExtensionRegistration, validateAllRegisteredExtensions } from './extension-registry';
import { assertValidAnalyticsExtension, assertValidEngineExtension, assertValidRuleExtension, assertValidSliceExtension } from './constraints';
import { ExtensionCategory, type AnalyticsExtension, type EngineExtension, type RuleExtension, type SliceExtension } from './extension-types';

export function registerSliceExtension(extension: SliceExtension): SliceExtension {
  return registerExtension(assertValidSliceExtension(extension)) as SliceExtension;
}

export function registerEngineExtension(extension: EngineExtension): EngineExtension {
  return registerExtension(assertValidEngineExtension(extension)) as EngineExtension;
}

export function registerRuleExtension(extension: RuleExtension): RuleExtension {
  return registerExtension(assertValidRuleExtension(extension)) as RuleExtension;
}

export function registerAnalyticsExtension(extension: AnalyticsExtension): AnalyticsExtension {
  return registerExtension(assertValidAnalyticsExtension(extension)) as AnalyticsExtension;
}

export function validateAllExtensions(): void {
  validateAllRegisteredExtensions();
}

export function initializeExtensibility(): void {
  validateAllExtensions();
}

export {
  getExtensions,
  getExtensionsByCategory,
  validateExtensionRegistration,
  ExtensionCategory,
};
