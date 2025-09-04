// src/main.ts (asegura animations)
import { bootstrapApplication } from '@angular/platform-browser';
import { provideAnimations } from '@angular/platform-browser/animations';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component'; // si usas bootstrap standalone
bootstrapApplication(AppComponent, { providers: [provideAnimations(), ...(appConfig.providers ?? [])]});
