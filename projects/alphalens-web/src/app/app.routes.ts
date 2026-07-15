import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'watchlist',
    loadComponent: () =>
      import('./features/watchlist/watchlist.component').then((m) => m.WatchlistComponent),
  },
  { path: '', pathMatch: 'full', redirectTo: 'watchlist' },
];
