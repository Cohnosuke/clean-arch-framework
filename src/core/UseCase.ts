import type { Result } from './Result.js';

/**
 * アプリケーション層ユースケース基底
 * 依存方向: UseCase → Domain（Port のみ）。Infrastructure には依存しない。
 */
export abstract class UseCase<TInput, TOutput, TError = string> {
  abstract execute(input: TInput): Promise<Result<TOutput, TError>> | Result<TOutput, TError>;
}
