import type { Todo, TodoId, TodoRepository } from '../domain/Todo.js';

/** Todo リポジトリの In-Memory 実装（Infrastructure） */
export class InMemoryTodoRepository implements TodoRepository {
  private store = new Map<string, Todo>();

  async findById(id: TodoId): Promise<Todo | null> {
    return this.store.get(id.toString()) ?? null;
  }

  async save(entity: Todo): Promise<void> {
    this.store.set(entity.id.toString(), entity);
  }

  async delete(id: TodoId): Promise<void> {
    this.store.delete(id.toString());
  }

  async findAll(): Promise<Todo[]> {
    return [...this.store.values()].sort(
      (a, b) => a.createdAt.getTime() - b.createdAt.getTime()
    );
  }
}
