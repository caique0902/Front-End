import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home';
import { PontosColetaComponent } from './pages/pontos-coleta/pontos-coleta';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'pontos', component: PontosColetaComponent }
];
