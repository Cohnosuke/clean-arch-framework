import { UseCase, Result } from '../../../index.js';
import { Todo, TodoTitle, TodoCreatedEvent } from '../domain/Todo.js';
import type { TodoRepository } from '../domain/Todo.js';
import type { EventBus } from '../../../core/EventBus.js';

export interface CreateTodoInput {
  title: string;
}

export interface CreateTodoOutput {
  id: string;
  title: string;
  completed: boolean;
  createdAt: string;
}

/** Todo 作成ユースケース */
export class CreateTodoUseCase extends UseCase<CreateTodoInput, CreateTodoOutput> {
  constructor(
    private readonly todoRepository: TodoRepository,
    private readonly eventBus: EventBus
  ) {
    super();
  }

  async execute(input: CreateTodoInput) {
    try {
      const title = TodoTitle.create(input.title);
      const todo = Todo.create(title);

      await this.todoRepository.save(todo);
      await this.eventBus.publish(new TodoCreatedEvent(todo.id.toString(), todo.title.value));

      return Result.ok({
        id: todo.id.toString(),
        title: todo.title.value,
        completed: todo.completed,
        createdAt: todo.createdAt.toISOString(),
      });
    } catch (e) {
      const message = e instanceof Error ? e.message : 'Todo の作成に失敗しました';
      return Result.fail(message);
    }
  }
}
