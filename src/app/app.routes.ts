import { Routes } from '@angular/router';
import { VitrineComponent } from './pages/vitrine/vitrine';
import { DetalhesComponent } from './detalhes/detalhes';
import { CartPageComponent } from './carrinho/carrinho.component';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'vitrine',
    pathMatch: 'full'
  },
  {
    path: 'vitrine',
    component: VitrineComponent
  },
  {
    path: 'produto/:id',
    component: DetalhesComponent
  },
  {path: 'carrinho', component: CartPageComponent}
];
