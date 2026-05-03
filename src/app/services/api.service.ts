import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private baseUrl = 'http://localhost:8080';

  constructor(private http: HttpClient) { }

  // Chat endpoints
  createChat(prompt: string): Observable<any> {
    return this.http.post(`${this.baseUrl}/chat/create`, { prompt });
  }

  getAllChats(): Observable<any> {
    return this.http.get(`${this.baseUrl}/chat/all`);
  }

  getChatById(id: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/chat/${id}`);
  }

  updateChat(id: string, prompt: string): Observable<any> {
    return this.http.put(`${this.baseUrl}/chat/${id}`, { prompt });
  }

  deleteChat(id: string): Observable<any> {
    return this.http.delete(`${this.baseUrl}/chat/${id}`);
  }

  getChatStats(): Observable<any> {
    return this.http.get(`${this.baseUrl}/chat/stats`);
  }

  // Image endpoints
  createImage(prompt: string): Observable<any> {
    return this.http.post(`${this.baseUrl}/image/create`, { prompt });
  }

  getAllImages(): Observable<any> {
    return this.http.get(`${this.baseUrl}/image/all`);
  }

  getImageById(id: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/image/${id}`);
  }

  updateImage(id: string, prompt: string): Observable<any> {
    return this.http.put(`${this.baseUrl}/image/${id}`, { prompt });
  }

  deleteImage(id: string): Observable<any> {
    return this.http.delete(`${this.baseUrl}/image/${id}`);
  }
}