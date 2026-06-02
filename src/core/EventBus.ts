import type { DomainEvent } from './DomainEvent.js';

export type EventHandler<T extends DomainEvent = DomainEvent> = (event: T) => void | Promise<void>;

/**
 * ドメインイベント配信（In-Process）
 */
export class EventBus {
  private handlers = new Map<string, EventHandler[]>();

  subscribe<T extends DomainEvent>(eventName: string, handler: EventHandler<T>): () => void {
    const list = this.handlers.get(eventName) ?? [];
    list.push(handler as EventHandler);
    this.handlers.set(eventName, list);

    return () => {
      const current = this.handlers.get(eventName) ?? [];
      this.handlers.set(
        eventName,
        current.filter((h) => h !== handler)
      );
    };
  }

  async publish(event: DomainEvent): Promise<void> {
    const list = this.handlers.get(event.eventName) ?? [];
    await Promise.all(list.map((handler) => handler(event)));
  }

  clear(): void {
    this.handlers.clear();
  }
}
