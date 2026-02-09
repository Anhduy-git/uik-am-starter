import {
  ApplicationConfig, importProvidersFrom, LOCALE_ID,
  provideBrowserGlobalErrorListeners,
  provideZoneChangeDetection
} from '@angular/core';
import {provideRouter} from '@angular/router';

import {routes} from './app.routes';
import {provideUikCore, UikAppContextToAppTitleConverter} from '@visiativ/uik-am';
import {provideHttpClient, withInterceptorsFromDi} from '@angular/common/http';
import localeFr from '@angular/common/locales/fr';
import {registerLocaleData} from '@angular/common';
import {MatPaginatorIntl} from '@angular/material/paginator';
import {getCustomPaginatorIntl} from './shared/paginator-intl';

registerLocaleData(localeFr)

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    // Registers core services and configuration required by the UIK AM library.
    provideUikCore(),
    // Registers Angular's HttpClient and enables dependency-injected HTTP interceptors.
    // This is required for UIK service or component that depends on HttpClient, such as UikBrandingService.
    provideHttpClient(withInterceptorsFromDi()),

    UikAppContextToAppTitleConverter,
    { provide: LOCALE_ID, useValue: 'fr-FR' },
    { provide: MatPaginatorIntl, useFactory: getCustomPaginatorIntl }

  ]
};
