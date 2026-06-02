import type { Container } from './Container.js';

/**
 * 機能モジュール（Bounded Context）の組み立て単位
 */
export interface Module {
  /** DI コンテナへ依存関係を登録 */
  register(container: Container): void;
}
