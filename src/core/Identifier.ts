/**
 * エンティティ ID 用の値オブジェクト基底
 */
export abstract class Identifier<T = string> {
  constructor(protected readonly value: T) {
    this.validate();
  }

  protected abstract validate(): void;

  equals(other?: Identifier<T>): boolean {
    if (!other) return false;
    return this.value === other.value;
  }

  toString(): string {
    return String(this.value);
  }

  toValue(): T {
    return this.value;
  }
}
