import { Routes } from '@angular/router';
import { VitrineComponent } from './pages/vitrine/vitrine';
import { DetalhesComponent } from './detalhes/detalhes';
import { CartPageComponent } from './carrinho/carrinho.component';
import { Cadastrar } from './cadastrar/cadastrar';
import { LoginComponent } from './login/login';
import { EsqSenhaComponent } from './esqsenha/esqsenha';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },

  {
    path: 'login',
    component: LoginComponent
  },

  {
    path: 'esqsenha',
    component: EsqSenhaComponent
  },

  {
    path: 'cadastrar',
    component: Cadastrar
  },

  {
    path: 'vitrine',
    component: VitrineComponent
  },

  {
    path: 'produto/:id',
    component: DetalhesComponent
  },

  {
    path: 'carrinho',
    component: CartPageComponent
  }
];
