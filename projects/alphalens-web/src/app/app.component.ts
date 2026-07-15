import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink],
  template: `
    <header>
      <h1>AlphaLens</h1>
      <nav>
        <a routerLink="/watchlist">Watchlist</a>
        <!-- Phase 2: <a routerLink="/movers">Today's Movers</a> -->
      </nav>
    </header>
    <main>
      <router-outlet />
    </main>
  `,
  styles: `
    header {
      display: flex; align-items: center; gap: 2rem;
      padding: 0.75rem 1.5rem; background: #101828; color: #fff;
    }
    h1 { font-size: 1.2rem; margin: 0; }
    nav a { color: #cbd5e1; text-decoration: none; margin-right: 1rem; }
    nav a:hover { color: #fff; }
    main { max-width: 900px; margin: 1.5rem auto; padding: 0 1rem; }
  `,
})
export class AppComponent {}
