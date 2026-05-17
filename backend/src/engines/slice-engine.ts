export abstract class SliceEngine<TState, TUpdate = Partial<TState>> {
  public abstract readonly sliceName: string;

  protected abstract initialState: TState;

  public applyUpdate(state: TState, update: TUpdate): TState {
    const nextState = this.mergeState(state, update);
    this.validate(nextState);
    return this.serialize(nextState);
  }

  public validate(state: TState): void {
    if (state === null || state === undefined) {
      throw new Error(`${this.sliceName} state is required`);
    }
  }

  public serialize(state: TState): TState {
    return deepFreeze(deepClone(state));
  }

  public getInitialState(): TState {
    this.validate(this.initialState);
    return this.serialize(this.initialState);
  }

  protected mergeState(state: TState, update: TUpdate): TState {
    return {
      ...(state as Record<string, unknown>),
      ...(update as Record<string, unknown>),
    } as TState;
  }
}

function deepClone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

function deepFreeze<T>(value: T): T {
  if (value === null || typeof value !== 'object') {
    return value;
  }

  Object.freeze(value);

  for (const key of Object.keys(value as Record<string, unknown>)) {
    const nestedValue = (value as Record<string, unknown>)[key];
    if (nestedValue && typeof nestedValue === 'object' && !Object.isFrozen(nestedValue)) {
      deepFreeze(nestedValue);
    }
  }

  return value;
}