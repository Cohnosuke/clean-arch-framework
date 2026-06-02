import { createTodoApp, TodoTokens } from './composition/TodoModule.js';
import type { CreateTodoController, ListTodosController } from './adapters/TodoController.js';
import type { EventBus } from '../../core/EventBus.js';
import { TodoCreatedEvent } from './domain/Todo.js';

/** Todo サンプルアプリの実行デモ */
async function main() {
  const container = createTodoApp();
  const eventBus = container.resolve<EventBus>(TodoTokens.EventBus);

  eventBus.subscribe('todo.created', (event) => {
    const e = event as TodoCreatedEvent;
    console.log(`[Event] ${e.eventName}: id=${e.todoId}`);
  });

  const createController = container.resolve<CreateTodoController>(TodoTokens.CreateTodoController);
  const listController = container.resolve<ListTodosController>(TodoTokens.ListTodosController);

  console.log('--- Create Todo ---');
  const created = await createController.handle({ title: 'クリーンアーキテクチャを学ぶ' });
  console.log(JSON.stringify(created, null, 2));

  console.log('\n--- Create Todo (invalid) ---');
  const invalid = await createController.handle({ title: '   ' });
  console.log(JSON.stringify(invalid, null, 2));

  console.log('\n--- List Todos ---');
  const list = await listController.handle();
  console.log(JSON.stringify(list, null, 2));
}

main().catch(console.error);
