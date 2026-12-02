import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  // Route paramétrée : on ne peut pas pré-générer toutes les valeurs de :id,
  // donc cette page est affichée directement dans le navigateur
  {
    path: 'inscription/:id',
    renderMode: RenderMode.Client
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender
  }
];
