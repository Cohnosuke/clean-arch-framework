import { UseCase, Result } from '../../../index.js';
import type { TodoRepository } from '../domain/Todo.js';

export interface TodoItemDto {
  id: string;
  title: string;
  completed: boolean;
  createdAt: string;
}

export interface ListTodosOutput {
  items: TodoItemDto[];
}

/** Todo 一覧ユースケース */
export class ListTodosUseCase extends UseCase<void, ListTodosOutput> {
  constructor(private readonly todoRepository: TodoRepository) {
    super();
  }

  async execute() {
    const todos = await this.todoRepository.findAll();

    return Result.ok({
      items: todos.map((todo) => ({
        id: todo.id.toString(),
        title: todo.title.value,
        completed: todo.completed,
        createdAt: todo.createdAt.toISOString(),
      })),
    });
  }
}
