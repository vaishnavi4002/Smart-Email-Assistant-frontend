import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class EmailService {
  private apiUrl = 'http://localhost:8080/api/email/generate'; 
  constructor(private http: HttpClient) {}

 generateEmail(content: string, tone: string): Observable<string> {
    return this.http.post(this.apiUrl, { content, tone }, { responseType: 'text' });
  }
}
