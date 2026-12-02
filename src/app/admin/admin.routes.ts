import { Routes } from '@angular/router';

export const ADMIN_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./admin/admin').then(c => c.Admin),
    // Routes enfants : affichées dans le <router-outlet> du composant Admin
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      {
        path: 'dashboard',
        loadComponent: () => import('./dashboard/dashboard').then(c => c.Dashboard),
        data: { titre: 'Tableau de bord' }
      },
      {
        path: 'ajouter',
        loadComponent: () => import('./ajouter-conference/ajouter-conference').then(c => c.AjouterConference),
        data: { titre: 'Ajouter une conférence' }
      }
    ]
  }
];
