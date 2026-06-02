import { BasePresenter } from '../../../core/Presenter.js';
import type { CreateTodoOutput } from '../application/CreateTodoUseCase.js';
import type { ListTodosOutput } from '../application/ListTodosUseCase.js';

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

/** 作成結果 Presenter */
export class CreateTodoPresenter extends BasePresenter<ApiResponse<CreateTodoOutput>> {
  presentSuccess(data: CreateTodoOutput): void {
    this.present({ success: true, data });
  }

  presentError(message: string): void {
    this.present({ success: false, error: message });
  }
}

/** 一覧結果 Presenter */
export class ListTodosPresenter extends BasePresenter<ApiResponse<ListTodosOutput>> {
  presentSuccess(data: ListTodosOutput): void {
    this.present({ success: true, data });
  }

  presentError(message: string): void {
    this.present({ success: false, error: message });
  }
}
