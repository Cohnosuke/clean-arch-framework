/**
 * 入力 Adapter（Controller）
 * HTTP / CLI / UI イベントをユースケース入力 DTO に変換する
 */
export abstract class Controller<TRequest, TResponse> {
  abstract handle(request: TRequest): Promise<TResponse> | TResponse;
}
