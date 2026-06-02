import { randomUUID } from 'node:crypto';
import { Identifier } from '../../../core/Identifier.js';
import { Entity } from '../../../core/Entity.js';
import { ValueObject } from '../../../core/ValueObject.js';
import { DomainEvent } from '../../../core/DomainEvent.js';
import type { ReadRepository, Repository } from '../../../core/Repository.js';

/** Todo ID */
export class TodoId extends Identifier<string> {
  protected validate(): void {
    if (!this.value || this.value.trim() === '') {
      throw new Error('TodoId は空にできません');
    }
  }

  static create(value: string): TodoId {
    return new TodoId(value);
  }

  static generate(): TodoId {
    return new TodoId(randomUUID());
  }
}

/** Todo タイトル（値オブジェクト） */
export class TodoTitle extends ValueObject<{ value: string }> {
  protected validate(): void {
    const v = this.props.value.trim();
    if (v.length === 0) throw new Error('タイトルは必須です');
    if (v.length > 200) throw new Error('タイトルは200文字以内です');
  }

  get value(): string {
    return this.props.value.trim();
  }

  static create(value: string): TodoTitle {
    return new TodoTitle({ value });
  }
}

/** Todo エンティティ */
export class Todo extends Entity<TodoId> {
  private constructor(
    id: TodoId,
    private _title: TodoTitle,
    private _completed: boolean,
    readonly createdAt: Date
  ) {
    super(id);
  }

  get title(): TodoTitle {
    return this._title;
  }

  get completed(): boolean {
    return this._completed;
  }

  static create(title: TodoTitle): Todo {
    return new Todo(TodoId.generate(), title, false, new Date());
  }

  static reconstitute(id: TodoId, title: TodoTitle, completed: boolean, createdAt: Date): Todo {
    return new Todo(id, title, completed, createdAt);
  }

  complete(): void {
    this._completed = true;
  }
}

/** Todo 作成ドメインイベント */
export class TodoCreatedEvent extends DomainEvent {
  constructor(readonly todoId: string, readonly title: string) {
    super();
  }

  get eventName(): string {
    return 'todo.created';
  }
}

/** Todo リポジトリ Port */
export interface TodoRepository extends Repository<Todo, TodoId>, ReadRepository<Todo> {}
