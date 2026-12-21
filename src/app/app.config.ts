import { ApplicationConfig, provideExperimentalZonelessChangeDetection } from '@angular/core';
import { HashLocationStrategy, LocationStrategy } from '@angular/common';

// Private previews are served from a single folder, so they route with #/paths. The live site never sets this flag.
const previewHash = typeof window !== 'undefined' && !!(window as unknown as { __PREVIEW_HASH?: boolean }).__PREVIEW_HASH;
import { provideRouter, withComponentInputBinding, withInMemoryScrolling } from '@angular/router';
import { routes } from './app.routes';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';

export const appConfig: ApplicationConfig = {
  providers: [
    provideExperimentalZonelessChangeDetection(),
    provideRouter(
      routes,
      withComponentInputBinding(),
      withInMemoryScrolling({ anchorScrolling: 'enabled', scrollPositionRestoration: 'enabled' })
    ),
    provideClientHydration(withEventReplay()),
    ...(previewHash ? [{ provide: LocationStrategy, useClass: HashLocationStrategy }] : [])
  ]
};