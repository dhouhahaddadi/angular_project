import { Routes } from '@angular/router';
import { Accueil } from './components/accueil/accueil';
import { Home } from './components/home/home';
import { Inscription } from './components/inscription/inscription';

export const routes: Routes = [
  // URL vide : on redirige vers l'accueil
  { path: '', redirectTo: 'accueil', pathMatch: 'full' },

  // Chargés immédiatement avec l'application
  { path: 'accueil', component: Accueil },
  { path: 'conferences', component: Home },

  // Route paramétrée : :id est la partie variable de l'URL (ex : /inscription/2)
  { path: 'inscription/:id', component: Inscription },

  // Lazy loading : la partie admin est chargée seulement quand on clique sur Admin
  {
    path: 'admin',
    loadChildren: () => import('./admin/admin.routes').then(r => r.ADMIN_ROUTES)
  },

  // Wildcard : toute URL inconnue renvoie vers l'accueil (toujours en dernier)
  { path: '**', redirectTo: 'accueil' }
];
