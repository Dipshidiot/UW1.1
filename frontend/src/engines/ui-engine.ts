export interface UiEngineState {
  loadingMap: Record<string, boolean>;
  errorMap: Record<string, string | null>;
}

export function buildUiEngineState(entries: Array<{ key: string; loading: boolean; error: string | null }>): UiEngineState {
  return entries.reduce<UiEngineState>(
    (acc, entry) => {
      acc.loadingMap[entry.key] = entry.loading;
      acc.errorMap[entry.key] = entry.error;
      return acc;
    },
    { loadingMap: {}, errorMap: {} },
  );
}

export function hasBlockingUiError(uiState: UiEngineState): boolean {
  return Object.values(uiState.errorMap).some((value) => value !== null);
}
