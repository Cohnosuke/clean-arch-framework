/**
 * リポジトリ Port（ドメイン層で定義、Infrastructure 層で実装）
 */
export interface Repository<TEntity, TId> {
  findById(id: TId): Promise<TEntity | null>;
  save(entity: TEntity): Promise<void>;
  delete(id: TId): Promise<void>;
}

/**
 * 一覧取得が必要な Port 用の拡張
 */
export interface ReadRepository<TEntity> {
  findAll(): Promise<TEntity[]>;
}
