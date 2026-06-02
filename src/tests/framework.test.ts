import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { Result } from '../core/Result.js';
import { Container } from '../core/Container.js';
import { EventBus } from '../core/EventBus.js';
import { TodoTitle } from '../examples/todo/domain/Todo.js';
import { CreateTodoUseCase } from '../examples/todo/application/CreateTodoUseCase.js';
import { InMemoryTodoRepository } from '../examples/todo/infrastructure/InMemoryTodoRepository.js';
import { createTodoApp, TodoTokens } from '../examples/todo/composition/TodoModule.js';
import { CreateTodoController } from '../examples/todo/adapters/TodoController.js';

describe('Result', () => {
  it('ok / fail', () => {
    const ok = Result.ok(42);
    const fail = Result.fail('error');
    assert.equal(Result.isOk(ok), true);
    assert.equal(Result.isFail(fail), true);
    if (Result.isOk(ok)) assert.equal(ok.value, 42);
    if (Result.isFail(fail)) assert.equal(fail.error, 'error');
  });
});

describe('Container', () => {
  it('シングルトンを解決できる', () => {
    const c = new Container();
    let count = 0;
    c.registerSingleton('svc', () => {
      count++;
      return { id: count };
    });
    const a = c.resolve<{ id: number }>('svc');
    const b = c.resolve<{ id: number }>('svc');
    assert.equal(a.id, 1);
    assert.equal(b.id, 1);
  });
});

describe('CreateTodoUseCase', () => {
  it('Todo を作成できる', async () => {
    const repo = new InMemoryTodoRepository();
    const bus = new EventBus();
    const useCase = new CreateTodoUseCase(repo, bus);

    const result = await useCase.execute({ title: 'テスト' });
    assert.equal(Result.isOk(result), true);
    if (Result.isOk(result)) {
      assert.equal(result.value.title, 'テスト');
      assert.equal(result.value.completed, false);
    }
  });

  it('空タイトルは拒否', async () => {
    const useCase = new CreateTodoUseCase(new InMemoryTodoRepository(), new EventBus());
    const result = await useCase.execute({ title: '  ' });
    assert.equal(Result.isFail(result), true);
  });
});

describe('TodoTitle', () => {
  it('200文字超は拒否', () => {
    assert.throws(() => TodoTitle.create('a'.repeat(201)));
  });
});

describe('TodoModule', () => {
  it('Controller 経由で API レスポンスを返す', async () => {
    const container = createTodoApp();
    const controller = container.resolve<CreateTodoController>(TodoTokens.CreateTodoController);
    const response = await controller.handle({ title: 'モジュール経由' });
    assert.equal(response.success, true);
    assert.equal(response.data?.title, 'モジュール経由');
  });
});
