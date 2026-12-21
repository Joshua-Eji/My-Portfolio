import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', title: 'Joshua Ejiobih, Software Engineer', loadComponent: () => import('./v2/home-v2.component').then(m => m.HomeV2Component), data: { v2: true } },
  { path: 'engineering', pathMatch: 'full', redirectTo: '' },
  { path: 'engineering/foodrisk', title: 'FoodRisk AI Case Study | Joshua Ejiobih', loadComponent: () => import('./v2/case-v2.component').then(m => m.CaseV2Component), data: { v2: true, slug: 'foodrisk' } },
  { path: 'engineering/scs', title: 'Sponsor Compliance System Case Study | Joshua Ejiobih', loadComponent: () => import('./v2/case-v2.component').then(m => m.CaseV2Component), data: { v2: true, slug: 'scs' } },
  { path: 'engineering/spiritconnect', title: 'Spirit Connect Case Study | Joshua Ejiobih', loadComponent: () => import('./v2/case-v2.component').then(m => m.CaseV2Component), data: { v2: true, slug: 'spiritconnect' } },
  { path: 'resume', title: 'Résumé | Joshua Ejiobih', loadComponent: () => import('./v2/resume-v2.component').then(m => m.ResumeV2Component), data: { v2: true } },
  { path: 'journey', redirectTo: '' },
  { path: 'contact', redirectTo: '' },
  { path: '**', redirectTo: '' }
];
