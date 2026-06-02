import { Controller } from '../../../core/Controller.js';
import { Result } from '../../../core/Result.js';
import { CreateTodoUseCase } from '../application/CreateTodoUseCase.js';
import { ListTodosUseCase } from '../application/ListTodosUseCase.js';
import { CreateTodoPresenter, ListTodosPresenter, type ApiResponse } from './TodoPresenter.js';
import type { CreateTodoOutput } from '../application/CreateTodoUseCase.js';
import type { ListTodosOutput } from '../application/ListTodosUseCase.js';

export interface CreateTodoRequest {
  title: string;
}

/** Todo 作成 Controller（入力 Adapter） */
export class CreateTodoController extends Controller<
  CreateTodoRequest,
  ApiResponse<CreateTodoOutput>
> {
  constructor(
    private readonly useCase: CreateTodoUseCase,
    private readonly presenter: CreateTodoPresenter
  ) {
    super();
  }

  async handle(request: CreateTodoRequest) {
    const result = await this.useCase.execute({ title: request.title });

    if (Result.isOk(result)) {
      this.presenter.presentSuccess(result.value);
    } else {
      this.presenter.presentError(result.error);
    }

    return this.presenter.getViewModel();
  }
}

/** Todo 一覧 Controller */
export class ListTodosController extends Controller<void, ApiResponse<ListTodosOutput>> {
  constructor(
    private readonly useCase: ListTodosUseCase,
    private readonly presenter: ListTodosPresenter
  ) {
    super();
  }

  async handle() {
    const result = await this.useCase.execute();

    if (Result.isOk(result)) {
      this.presenter.presentSuccess(result.value);
    } else {
      this.presenter.presentError(result.error);
    }

    return this.presenter.getViewModel();
  }
}
