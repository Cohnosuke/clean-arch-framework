# Clean Arch Framework

クリーンアーキテクチャ（Uncle Bob）の依存ルールに沿った TypeScript フレームワークです。

## レイヤー構成

```
┌─────────────────────────────────────────────┐
│  Frameworks & Drivers (Infrastructure)      │  ← DB, HTTP, CLI
├─────────────────────────────────────────────┤
│  Interface Adapters (Adapters)              │  ← Controller, Presenter, Gateway
├─────────────────────────────────────────────┤
│  Application (Use Cases)                    │  ← アプリケーションルール
├─────────────────────────────────────────────┤
│  Domain (Entities, Value Objects, Ports)    │  ← エンタープライズルール
└─────────────────────────────────────────────┘
         依存の方向: 外 → 内 のみ
```

## コア API

| クラス / 型 | 層 | 役割 |
|------------|-----|------|
| `Entity` | Domain | ID で同一性を持つエンティティ |
| `ValueObject` | Domain | 値で同一性を持つオブジェクト |
| `Identifier` | Domain | エンティティ ID |
| `Repository` | Domain | 永続化 Port（interface） |
| `UseCase` | Application | ユースケース基底 |
| `Controller` | Adapters | 入力 Adapter |
| `Presenter` | Adapters | 出力 Port |
| `Result` | Core | 成功 / 失敗の明示的な戻り値 |
| `EventBus` | Core | ドメインイベント配信 |
| `Container` | Composition | 依存性注入 |
| `Module` | Composition | 機能単位の組み立て |

## セットアップ

```bash
cd clean-arch-framework
npm install
npm run build
npm test
npm run example
```

## 新機能の追加手順

1. **Domain** — エンティティ・値オブジェクト・Repository Port を定義
2. **Application** — `UseCase` を継承し、Port のみに依存
3. **Infrastructure** — Repository Port を実装（DB / API 等）
4. **Adapters** — `Controller` / `Presenter` で入出力を変換
5. **Composition** — `Module` で `Container` に登録

## サンプル: Todo

`src/examples/todo/` に完全な実装例があります。

```
examples/todo/
  domain/           Todo エンティティ, TodoRepository Port
  application/      CreateTodoUseCase, ListTodosUseCase
  infrastructure/   InMemoryTodoRepository
  adapters/         TodoController, TodoPresenter
  composition/      TodoModule（DI 組み立て）
  run.ts            実行デモ
```

## 利用例

```typescript
import {
  Entity, ValueObject, UseCase, Result,
  Container, Module, Controller, BasePresenter,
} from 'clean-arch-framework';
```

```typescript
// Composition Root
const container = new Container();
new TodoModule().register(container);
const controller = container.resolve(TodoTokens.CreateTodoController);
const response = await controller.handle({ title: 'タスク' });
```

## 設計原則

- **依存性逆転**: Domain は Infrastructure を知らない。Port（interface）経由のみ
- **ユースケース中心**: ビジネスフローは Application 層に集約
- **Result 型**: 例外に頼らず、失敗を型で表現
- **Composition Root**: オブジェクトグラフの組み立ては `Module` / `Container` に一元化
