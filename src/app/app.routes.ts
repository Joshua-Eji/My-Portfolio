import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', title: 'Joshua Ejiobih, Software Engineer', loadComponent: () => import('./home/home.component').then(m => m.HomeComponent) },
  { path: 'engineering', title: 'Engineering Work | Joshua Ejiobih', loadComponent: () => import('./engineering/engineering.component').then(m => m.EngineeringComponent) },
  { path: 'engineering/foodrisk', title: 'FoodRisk AI Case Study | Joshua Ejiobih', loadComponent: () => import('./engineering/foodrisk.component').then(m => m.FoodriskComponent) },
  { path: 'engineering/scs', title: 'Sponsor Compliance System Case Study | Joshua Ejiobih', loadComponent: () => import('./engineering/scs.component').then(m => m.ScsComponent) },
  { path: 'engineering/spiritconnect', title: 'Spirit Connect Case Study | Joshua Ejiobih', loadComponent: () => import('./engineering/spiritconnect.component').then(m => m.SpiritconnectComponent) },
  { path: 'resume', title: 'Resume | Joshua Ejiobih', loadComponent: () => import('./resume/resume.component').then(m => m.ResumeComponent) },
  { path: 'journey', title: 'Journey | Joshua Ejiobih', loadComponent: () => import('./journey/journey.component').then(m => m.JourneyComponent) },
  { path: 'contact', title: 'Contact | Joshua Ejiobih', loadComponent: () => import('./contact/contact.component').then(m => m.ContactComponent) },
  { path: '**', redirectTo: '' }
];
