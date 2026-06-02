/**
 * ユースケースの戻り値用 Result 型（例外に頼らないエラー処理）
 */
export type Result<T, E = string> =
  | { ok: true; value: T }
  | { ok: false; error: E };

export const Result = {
  ok<T>(value: T): Result<T, never> {
    return { ok: true, value };
  },

  fail<E>(error: E): Result<never, E> {
    return { ok: false, error };
  },

  isOk<T, E>(result: Result<T, E>): result is { ok: true; value: T } {
    return result.ok;
  },

  isFail<T, E>(result: Result<T, E>): result is { ok: false; error: E } {
    return !result.ok;
  },
};
