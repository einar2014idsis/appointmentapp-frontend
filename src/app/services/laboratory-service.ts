import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class LaboratoryService {
  private url = `${environment.baseUrl}/laboratories`;

  constructor(private http: HttpClient) {}

  list(): Observable<any[]> {
    return this.http.get<any[]>(this.url);
  }

  listByFamily(familyId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.url}/family/${familyId}`);
  }
}

