import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  template: `
    <header class="topo">
      <h1>🌱 Recicle</h1>
      <nav>
        <a routerLink="/">Meus Descarte</a>
        <a routerLink="/pontos">Pontos de Coleta</a>
      </nav>
    </header>

    <main class="container">
      <router-outlet />
    </main>
  `,
  styles: [`
    .topo { background: #1b5e20; color: white; padding: 16px 24px; display: flex; justify-content: space-between; align-items: center; }
    .topo h1 { margin: 0; font-size: 1.4rem; }
    nav { display: flex; gap: 16px; }
    nav a { color: white; text-decoration: none; font-weight: bold; }
    nav a:hover { text-decoration: underline; }
    .container { max-width: 700px; margin: 24px auto; padding: 0 16px; font-family: sans-serif; }
  `]
})
export class App {}
