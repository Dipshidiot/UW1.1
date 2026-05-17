import { assertCompatibleVersion } from './constraints';
import { validateExtension } from './validators/extension.validator';
import { ExtensionCategory, type AnyExtension } from './extension-types';

interface RegisteredExtension {
  extension: AnyExtension;
  registrationIndex: number;
}

const registry: RegisteredExtension[] = [];
let registrationCounter = 0;

export function registerExtension(extension: AnyExtension): AnyExtension {
  const validation = validateExtension(extension);

  if (!validation.valid || !validation.extension) {
    throw new Error(`Unable to register extension ${validation.extensionId}: ${validation.errors.join(' | ')}`);
  }

  const extensionToRegister = validation.extension;

  assertCompatibleVersion(extensionToRegister);

  const existing = registry.find((entry) => entry.extension.metadata.id === extensionToRegister.metadata.id);
  if (existing) {
    throw new Error(`Extension ${extensionToRegister.metadata.id} is already registered.`);
  }

  registry.push({ extension: extensionToRegister, registrationIndex: registrationCounter });
  registrationCounter += 1;

  return extensionToRegister;
}

export function getExtensions(): ReadonlyArray<AnyExtension> {
  return [...registry]
    .sort((left, right) => left.registrationIndex - right.registrationIndex)
    .map((entry) => entry.extension);
}

export function getExtensionsByCategory(category: ExtensionCategory): ReadonlyArray<AnyExtension> {
  return getExtensions().filter((extension) => extension.metadata.category === category);
}

export function validateExtensionRegistration(extension: unknown): AnyExtension {
  const validation = validateExtension(extension);

  if (!validation.valid || !validation.extension) {
    throw new Error(`Extension validation failed for ${validation.extensionId}: ${validation.errors.join(' | ')}`);
  }

  return validation.extension;
}

export function validateAllRegisteredExtensions(): void {
  for (const extension of getExtensions()) {
    validateExtensionRegistration(extension);
  }
}
