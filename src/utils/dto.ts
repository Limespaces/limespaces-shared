export abstract class BaseDto<T> {
  constructor(partial?: Partial<T>) {
    if (partial) Object.assign(this, partial);
  }
}
