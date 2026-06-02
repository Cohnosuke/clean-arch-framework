import { Container, EventBus, type Module } from '../../../index.js';
import { CreateTodoUseCase } from '../application/CreateTodoUseCase.js';
import { ListTodosUseCase } from '../application/ListTodosUseCase.js';
import { InMemoryTodoRepository } from '../infrastructure/InMemoryTodoRepository.js';
import { CreateTodoController, ListTodosController } from '../adapters/TodoController.js';
import { CreateTodoPresenter, ListTodosPresenter } from '../adapters/TodoPresenter.js';

/** DI トークン */
export const TodoTokens = {
  Repository: Symbol('TodoRepository'),
  EventBus: Symbol('EventBus'),
  CreateTodoUseCase: Symbol('CreateTodoUseCase'),
  ListTodosUseCase: Symbol('ListTodosUseCase'),
  CreateTodoController: Symbol('CreateTodoController'),
  ListTodosController: Symbol('ListTodosController'),
} as const;

/** Todo モジュール（Composition Root） */
export class TodoModule implements Module {
  register(container: Container): void {
    container.registerSingleton(TodoTokens.EventBus, () => new EventBus());
    container.registerSingleton(TodoTokens.Repository, () => new InMemoryTodoRepository());

    container.registerSingleton(TodoTokens.CreateTodoUseCase, () => {
      return new CreateTodoUseCase(
        container.resolve(TodoTokens.Repository),
        container.resolve(TodoTokens.EventBus)
      );
    });

    container.registerSingleton(TodoTokens.ListTodosUseCase, () => {
      return new ListTodosUseCase(container.resolve(TodoTokens.Repository));
    });

    container.registerTransient(TodoTokens.CreateTodoController, () => {
      return new CreateTodoController(
        container.resolve(TodoTokens.CreateTodoUseCase),
        new CreateTodoPresenter()
      );
    });

    container.registerTransient(TodoTokens.ListTodosController, () => {
      return new ListTodosController(
        container.resolve(TodoTokens.ListTodosUseCase),
        new ListTodosPresenter()
      );
    });
  }
}

/** アプリ起動用ファクトリ */
export function createTodoApp() {
  const container = new Container();
  new TodoModule().register(container);
  return container;
}
