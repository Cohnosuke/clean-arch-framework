import type { Identifier } from './Identifier.js';

/**
 * ドメインエンティティ基底（同一性は ID で判定）
 */
export abstract class Entity<TId extends Identifier<unknown>> {
  constructor(protected readonly _id: TId) {}

  get id(): TId {
    return this._id;
  }

  equals(other?: Entity<TId>): boolean {
    if (!other) return false;
    return this._id.equals(other._id);
  }
}
