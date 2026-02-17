import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { UserRecord } from '../models';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private apiUrl = 'http://localhost:3000/api';

  constructor(private http: HttpClient) { }

  getRecords(userId: number): Observable<UserRecord[]> {
    return this.http.get<UserRecord[]>(`${this.apiUrl}/records?userId=${userId}`);
  }
}
