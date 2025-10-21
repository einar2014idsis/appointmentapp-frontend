import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class FamilyService {
  private url = `${environment.baseUrl}/families`;

  constructor(private http: HttpClient) {}

  list(): Observable<any[]> {
    return this.http.get<any[]>(this.url);
  }

  listByCategory(categoryId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.url}/category/${categoryId}`);
  }
}
