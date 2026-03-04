import { Component, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzProgressModule } from 'ng-zorro-antd/progress';
import { NzStatisticModule } from 'ng-zorro-antd/statistic';
import { NzTagModule } from 'ng-zorro-antd/tag';
import { NzDividerModule } from 'ng-zorro-antd/divider';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzTypographyModule } from 'ng-zorro-antd/typography';
import { DynamicComponent } from '@a2ui/angular';
import { Types } from '@a2ui/lit/0.8';

export interface KpiCardProperties {
  title?: string;
  subtitle?: string;
  doneCount?: number;
  totalCount?: number;
  doneLabel?: string;
  pendingLabel?: string;
  color?: string;
  pendingColor?: string;
}

@Component({
  selector: 'app-kpi-card',
  standalone: true,
  imports: [
    CommonModule,
    NzCardModule,
    NzProgressModule,
    NzStatisticModule,
    NzTagModule,
    NzDividerModule,
    NzGridModule,
    NzTypographyModule,
  ],
  template: `
    <nz-card
      [nzTitle]="cardTitle"
      [nzExtra]="cardExtra"
      class="kpi-card"
    >
      <ng-template #cardTitle>
        <span class="kpi-card-title">{{ props().title || 'KPI Card' }}</span>
      </ng-template>
      <ng-template #cardExtra>
        <nz-tag [nzColor]="props().color || '#1677ff'">Live</nz-tag>
      </ng-template>

      <p class="kpi-subtitle" nz-typography nzType="secondary">
        {{ props().subtitle || '' }}
      </p>

      <div nz-row [nzGutter]="24" class="kpi-stats-row">
        <div nz-col [nzSpan]="12" class="kpi-stat-col">
          <nz-statistic
            [nzValue]="props().doneCount ?? 0"
            [nzTitle]="props().doneLabel || 'Done'"
            [nzValueStyle]="{ color: props().color || '#52c41a', fontSize: '36px', fontWeight: 'bold' }"
          ></nz-statistic>
        </div>
        <nz-divider nzType="vertical" class="kpi-divider"></nz-divider>
        <div nz-col [nzSpan]="12" class="kpi-stat-col">
          <nz-statistic
            [nzValue]="pendingCount()"
            [nzTitle]="props().pendingLabel || 'Pending'"
            [nzValueStyle]="{ color: props().pendingColor || '#ff4d4f', fontSize: '36px', fontWeight: 'bold' }"
          ></nz-statistic>
        </div>
      </div>

      <nz-divider></nz-divider>

      <div class="kpi-progress-section">
        <div class="kpi-progress-label">
          <span>Completion Rate</span>
          <strong>{{ completionPercent() }}%</strong>
        </div>
        <nz-progress
          [nzPercent]="completionPercent()"
          [nzStrokeColor]="props().color || '#52c41a'"
          nzStatus="active"
          [nzShowInfo]="false"
        ></nz-progress>
        <div class="kpi-progress-footer">
          <span style="color: #8c8c8c; font-size: 12px">
            {{ props().doneCount ?? 0 }} of {{ props().totalCount ?? 0 }} tasks completed
          </span>
        </div>
      </div>
    </nz-card>
  `,
  styles: [`
    .kpi-card {
      border-radius: 12px;
      box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
    }
    .kpi-card-title {
      font-size: 16px;
      font-weight: 600;
    }
    .kpi-subtitle {
      margin-bottom: 16px;
      font-size: 14px;
    }
    .kpi-stats-row {
      display: flex;
      align-items: center;
      margin-bottom: 8px;
    }
    .kpi-stat-col {
      text-align: center;
    }
    .kpi-divider {
      height: 60px;
    }
    .kpi-progress-section {
      margin-top: 8px;
    }
    .kpi-progress-label {
      display: flex;
      justify-content: space-between;
      margin-bottom: 8px;
      font-size: 13px;
      color: #595959;
    }
    .kpi-progress-footer {
      margin-top: 6px;
    }
  `],
})
export class KpiCardComponent extends DynamicComponent {
  props = computed<KpiCardProperties>(() => {
    const node = this.component() as Types.CustomNode;
    return (node?.properties ?? {}) as unknown as KpiCardProperties;
  });

  pendingCount = computed(() => {
    const p = this.props();
    return (p.totalCount ?? 0) - (p.doneCount ?? 0);
  });

  completionPercent = computed(() => {
    const p = this.props();
    const total = p.totalCount ?? 0;
    const done = p.doneCount ?? 0;
    if (total === 0) return 0;
    return Math.round((done / total) * 100);
  });
}
