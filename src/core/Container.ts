export type Factory<T> = () => T;
export type Token = string | symbol;
type Lifetime = 'singleton' | 'transient';

/**
 * 依存性注入コンテナ（Composition Root 用）
 */
export class Container {
  private instances = new Map<Token, unknown>();
  private factories = new Map<Token, Factory<unknown>>();
  private lifetimes = new Map<Token, Lifetime>();

  /** シングルトン登録 */
  registerSingleton<T>(token: Token, factory: Factory<T>): void {
    this.factories.set(token, factory as Factory<unknown>);
    this.lifetimes.set(token, 'singleton');
    this.instances.delete(token);
  }

  /** 都度生成 */
  registerTransient<T>(token: Token, factory: Factory<T>): void {
    this.factories.set(token, factory as Factory<unknown>);
    this.lifetimes.set(token, 'transient');
    this.instances.delete(token);
  }

  /** インスタンスを直接登録（常にシングルトン扱い） */
  registerInstance<T>(token: Token, instance: T): void {
    this.instances.set(token, instance);
    this.lifetimes.set(token, 'singleton');
  }

  resolve<T>(token: Token): T {
    const lifetime = this.lifetimes.get(token) ?? 'singleton';

    if (lifetime === 'singleton' && this.instances.has(token)) {
      return this.instances.get(token) as T;
    }

    const factory = this.factories.get(token);
    if (!factory) {
      if (this.instances.has(token)) {
        return this.instances.get(token) as T;
      }
      throw new Error(`Container: "${String(token)}" は登録されていません`);
    }

    const instance = factory();

    if (lifetime === 'singleton') {
      this.instances.set(token, instance);
    }

    return instance as T;
  }

  has(token: Token): boolean {
    return this.instances.has(token) || this.factories.has(token);
  }

  clear(): void {
    this.instances.clear();
    this.factories.clear();
    this.lifetimes.clear();
  }
}
