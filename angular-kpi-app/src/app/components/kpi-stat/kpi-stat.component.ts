import { Component, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzStatisticModule } from 'ng-zorro-antd/statistic';
import { DynamicComponent } from '@a2ui/angular';
import { Types } from '@a2ui/lit/0.8';

export interface KpiStatProperties {
  label?: string;
  value?: number;
  color?: string;
}

@Component({
  selector: 'app-kpi-stat',
  standalone: true,
  imports: [CommonModule, NzCardModule, NzStatisticModule],
  template: `
    <nz-card class="kpi-stat-card" [nzBodyStyle]="{ padding: '16px', textAlign: 'center' }">
      <nz-statistic
        [nzValue]="props().value ?? 0"
        [nzTitle]="props().label || 'Stat'"
        [nzValueStyle]="{ color: props().color || '#1677ff', fontSize: '28px', fontWeight: '600' }"
      ></nz-statistic>
    </nz-card>
  `,
  styles: [`
    .kpi-stat-card {
      border-radius: 8px;
      text-align: center;
      border: 1px solid #f0f0f0;
    }
  `],
})
export class KpiStatComponent extends DynamicComponent {
  props = computed<KpiStatProperties>(() => {
    const node = this.component() as Types.CustomNode;
    return (node?.properties ?? {}) as unknown as KpiStatProperties;
  });
}
