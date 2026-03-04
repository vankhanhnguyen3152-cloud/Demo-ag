import { Injectable, inject, signal, computed } from '@angular/core';
import { MessageProcessor } from '@a2ui/angular';
import { Types } from '@a2ui/lit/0.8';
import kpiConfig from '../mock-data/kpi-config.json';

export interface TodoItem {
  id: number;
  title: string;
  done: boolean;
}

@Injectable({ providedIn: 'root' })
export class KpiDataService {
  private readonly processor = inject(MessageProcessor);

  readonly surfaceId = kpiConfig.surfaceId;
  readonly surface = signal<Types.Surface | null>(null);
  readonly todos = signal<TodoItem[]>(kpiConfig.todos as TodoItem[]);

  readonly doneCount = computed(() => this.todos().filter(t => t.done).length);
  readonly pendingCount = computed(() => this.todos().filter(t => !t.done).length);
  readonly totalCount = computed(() => this.todos().length);
  readonly completionPercent = computed(() =>
    this.totalCount() > 0
      ? Math.round((this.doneCount() / this.totalCount()) * 100)
      : 0
  );

  initialize(): void {
    // Build messages with live counts from todos
    const messages: Types.ServerToClientMessage[] = [
      {
        beginRendering: {
          surfaceId: this.surfaceId,
          root: 'root-column',
          styles: { primaryColor: '#1677ff' },
        },
      } as unknown as Types.ServerToClientMessage,
      {
        surfaceUpdate: {
          surfaceId: this.surfaceId,
          components: [
            {
              id: 'root-column',
              component: { Column: { children: ['kpi-card-todo', 'stats-row'] } },
            },
            {
              id: 'kpi-card-todo',
              component: {
                KpiCard: {
                  title: kpiConfig.title,
                  subtitle: kpiConfig.description,
                  doneCount: this.doneCount(),
                  totalCount: this.totalCount(),
                  doneLabel: 'Completed',
                  pendingLabel: 'Pending',
                  color: '#52c41a',
                  pendingColor: '#ff4d4f',
                },
              },
            },
            {
              id: 'stats-row',
              component: {
                Row: {
                  children: ['done-stat', 'pending-stat', 'total-stat'],
                  distribution: 'spaceAround',
                },
              },
            },
            {
              id: 'done-stat',
              weight: 1,
              component: {
                KpiStat: { label: 'Completed', value: this.doneCount(), color: '#52c41a' },
              },
            },
            {
              id: 'pending-stat',
              weight: 1,
              component: {
                KpiStat: { label: 'Pending', value: this.pendingCount(), color: '#ff4d4f' },
              },
            },
            {
              id: 'total-stat',
              weight: 1,
              component: {
                KpiStat: { label: 'Total', value: this.totalCount(), color: '#1677ff' },
              },
            },
          ],
        },
      } as unknown as Types.ServerToClientMessage,
    ];

    this.processor.processMessages(messages);
    this.refreshSurface();
  }

  toggleTodo(id: number): void {
    this.todos.update(todos =>
      todos.map(t => (t.id === id ? { ...t, done: !t.done } : t))
    );
    this.initialize();
  }

  private refreshSurface(): void {
    const surfaces = this.processor.getSurfaces();
    const surface = surfaces.get(this.surfaceId) ?? null;
    this.surface.set(surface);
  }
}
