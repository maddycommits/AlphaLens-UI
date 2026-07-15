import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Company } from './models';

@Injectable({ providedIn: 'root' })
export class CompanyService {
  private readonly http = inject(HttpClient);
  private readonly base = '/api/v1/company';

  search(query: string): Observable<Company[]> {
    return this.http.get<Company[]>(`${this.base}/search`, { params: { q: query } });
  }

  getByTicker(ticker: string): Observable<Company> {
    return this.http.get<Company>(`${this.base}/${ticker}`);
  }
}
