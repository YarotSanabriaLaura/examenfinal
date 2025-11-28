import { Routes } from '@angular/router';

import { CocinaComponent } from './cocina/cocina.component';
import { EstufaComponent } from './estufa/estufa.component';
import { NuevaCocinaComponent } from './cocina/nueva-cocina.component';
import { NuevaEstufaComponent } from './estufa/nueva-estufa.component';
import { EditarCocinaComponent } from './cocina/editar-cocina.component';

export const routes: Routes = [

 
  { path: '', redirectTo: 'cocina', pathMatch: 'full' },

 
  { path: 'cocina/editar/:id', component: EditarCocinaComponent },

 
  { path: 'cocina', component: CocinaComponent },
  { path: 'cocina/nueva', component: NuevaCocinaComponent },

 
  { path: 'cocina/:id/estufas', component: EstufaComponent },
  { path: 'estufa', component: EstufaComponent },
  { path: 'estufa/nueva', component: NuevaEstufaComponent },

  
  { path: '**', redirectTo: 'cocina' }
];
