import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  // Rutas estáticas que sí se pueden prerender
  {
    path: '',
    renderMode: RenderMode.Prerender,
  },
  {
    path: 'cocina',
    renderMode: RenderMode.Prerender,
  },
  {
    path: 'cocina/nueva',
    renderMode: RenderMode.Prerender,
  },
  {
    path: 'estufa',
    renderMode: RenderMode.Prerender,
  },
  {
    path: 'estufa/nueva',
    renderMode: RenderMode.Prerender,
  },

  // Rutas DINÁMICAS (con :id) → NO se prerenderizan
  {
    path: 'cocina/editar/:id',
    renderMode: RenderMode.Server,
  },
  {
    path: 'cocina/:id/estufas',
    renderMode: RenderMode.Server,
  },

  // Catch-all
  {
    path: '**',
    renderMode: RenderMode.Server,
  },
];
