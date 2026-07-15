import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { debounceTime, distinctUntilChanged, switchMap, of, Subject } from 'rxjs';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { CompanyService } from '../../core/company.service';
import { Company } from '../../core/models';

const STORAGE_KEY = 'alphalens.watchlist';

/**
 * Watchlist stored in localStorage for now.
 * Phase 1 follow-up: persist via watchlist-service REST API.
 */
@Component({
  selector: 'app-watchlist',
  imports: [FormsModule],
  template: `
    <h2>My Watchlist</h2>

    <input
      type="search"
      placeholder="Search ticker or company name…"
      [ngModel]="query()"
      (ngModelChange)="onQuery($event)"
    />

    @if (results().length > 0) {
      <ul class="results">
        @for (c of results(); track c.ticker) {
          <li>
            <span><strong>{{ c.ticker }}</strong> — {{ c.name }} <em>({{ c.capCategory }})</em></span>
            <button (click)="add(c)" [disabled]="has(c.ticker)">
              {{ has(c.ticker) ? 'Added' : 'Add' }}
            </button>
          </li>
        }
      </ul>
    }

    @if (watchlist().length === 0) {
      <p class="empty">No stocks yet — search above to add up to {{ MAX }} stocks.</p>
    } @else {
      <table>
        <thead>
          <tr><th>Ticker</th><th>Name</th><th>Sector</th><th>Cap</th><th>Threshold</th><th></th></tr>
        </thead>
        <tbody>
          @for (c of watchlist(); track c.ticker) {
            <tr>
              <td><strong>{{ c.ticker }}</strong></td>
              <td>{{ c.name }}</td>
              <td>{{ c.sector }}</td>
              <td>{{ c.capCategory }}</td>
              <td>±{{ threshold(c.capCategory) }}%</td>
              <td><button class="remove" (click)="remove(c.ticker)">Remove</button></td>
            </tr>
          }
        </tbody>
      </table>
    }
  `,
  styles: `
    input { width: 100%; padding: 0.6rem; font-size: 1rem; border: 1px solid #d0d5dd; border-radius: 8px; }
    .results { list-style: none; padding: 0; border: 1px solid #e4e7ec; border-radius: 8px; background: #fff; }
    .results li { display: flex; justify-content: space-between; align-items: center; padding: 0.5rem 0.75rem; border-bottom: 1px solid #f2f4f7; }
    .results li:last-child { border-bottom: none; }
    table { width: 100%; margin-top: 1rem; border-collapse: collapse; background: #fff; border-radius: 8px; }
    th, td { text-align: left; padding: 0.6rem 0.75rem; border-bottom: 1px solid #f2f4f7; }
    th { color: #667085; font-weight: 600; font-size: 0.85rem; }
    button { cursor: pointer; padding: 0.3rem 0.8rem; border-radius: 6px; border: 1px solid #d0d5dd; background: #fff; }
    button:disabled { opacity: 0.5; cursor: default; }
    .remove { color: #b42318; }
    .empty { color: #667085; }
  `,
})
export class WatchlistComponent {
  readonly MAX = 10;

  private readonly companyService = inject(CompanyService);
  private readonly query$ = new Subject<string>();

  readonly query = signal('');
  readonly watchlist = signal<Company[]>(this.load());

  readonly results = toSignal(
    this.query$.pipe(
      debounceTime(250),
      distinctUntilChanged(),
      switchMap((q) => (q.trim().length >= 2 ? this.companyService.search(q) : of([]))),
      takeUntilDestroyed(),
    ),
    { initialValue: [] as Company[] },
  );

  onQuery(q: string): void {
    this.query.set(q);
    this.query$.next(q);
  }

  has(ticker: string): boolean {
    return this.watchlist().some((c) => c.ticker === ticker);
  }

  add(company: Company): void {
    if (this.has(company.ticker) || this.watchlist().length >= this.MAX) return;
    this.watchlist.update((list) => [...list, company]);
    this.save();
  }

  remove(ticker: string): void {
    this.watchlist.update((list) => list.filter((c) => c.ticker !== ticker));
    this.save();
  }

  threshold(cap: Company['capCategory']): number {
    return { LARGE: 2.0, MID: 3.0, SMALL: 4.5 }[cap];
  }

  private load(): Company[] {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
    } catch {
      return [];
    }
  }

  private save(): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.watchlist()));
  }
}
