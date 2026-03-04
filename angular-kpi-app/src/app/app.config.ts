import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { en_US, provideNzI18n } from 'ng-zorro-antd/i18n';
import { registerLocaleData } from '@angular/common';
import en from '@angular/common/locales/en';
import { provideA2UI, DEFAULT_CATALOG, type Catalog } from '@a2ui/angular';
import { KpiCardComponent } from './components/kpi-card/kpi-card.component';
import { KpiStatComponent } from './components/kpi-stat/kpi-stat.component';

registerLocaleData(en);

const customCatalog: Catalog = {
  ...DEFAULT_CATALOG,
  KpiCard: () => KpiCardComponent,
  KpiStat: () => KpiStatComponent,
};

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideNzI18n(en_US),
    provideA2UI({
      catalog: customCatalog,
      theme: {
        components: {
          AudioPlayer: {},
          Button: {},
          Card: {},
          Column: {},
          CheckBox: { container: {}, element: {}, label: {} },
          DateTimeInput: { container: {}, element: {}, label: {} },
          Divider: {},
          Image: {
            all: {},
            icon: {},
            avatar: {},
            smallFeature: {},
            mediumFeature: {},
            largeFeature: {},
            header: {},
          },
          Icon: {},
          List: {},
          Modal: { backdrop: {}, element: {} },
          MultipleChoice: { container: {}, element: {}, label: {} },
          Row: {},
          Slider: { container: {}, element: {}, label: {} },
          Tabs: {
            container: {},
            element: {},
            controls: { all: {}, selected: {} },
          },
          Text: {
            all: {},
            h1: {},
            h2: {},
            h3: {},
            h4: {},
            h5: {},
            caption: {},
            body: {},
          },
          TextField: { container: {}, element: {}, label: {} },
          Video: {},
        },
        elements: {
          a: {},
          audio: {},
          body: {},
          button: {},
          h1: {},
          h2: {},
          h3: {},
          h4: {},
          h5: {},
          iframe: {},
          input: {},
          p: {},
          pre: {},
          textarea: {},
          video: {},
        },
        markdown: {
          p: [],
          h1: [],
          h2: [],
          h3: [],
          h4: [],
          h5: [],
          ul: [],
          ol: [],
          li: [],
          a: [],
          strong: [],
          em: [],
        },
      },
    }),
  ],
};
