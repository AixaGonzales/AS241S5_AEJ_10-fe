import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiResponse, ChatRequest } from '../models/chat-request.model';
import { ImageRequest } from '../models/image-request.model';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private baseUrl = 'http://localhost:8080';

  constructor(private http: HttpClient) {}

  // Chat endpoints
  createChat(prompt: string): Observable<ApiResponse<ChatRequest>> {
    return this.http.post<ApiResponse<ChatRequest>>(`${this.baseUrl}/chat/create`, { prompt });
  }

  getAllChats(): Observable<ApiResponse<ChatRequest[]>> {
    return this.http.get<ApiResponse<ChatRequest[]>>(`${this.baseUrl}/chat/all`);
  }

  getChatById(id: string): Observable<ApiResponse<ChatRequest>> {
    return this.http.get<ApiResponse<ChatRequest>>(`${this.baseUrl}/chat/${id}`);
  }

  updateChat(id: string, prompt: string): Observable<ApiResponse<ChatRequest>> {
    return this.http.put<ApiResponse<ChatRequest>>(`${this.baseUrl}/chat/${id}`, { prompt });
  }

  deleteChat(id: string): Observable<ApiResponse<string>> {
    return this.http.delete<ApiResponse<string>>(`${this.baseUrl}/chat/${id}`);
  }

  getChatStats(): Observable<ApiResponse<number>> {
    return this.http.get<ApiResponse<number>>(`${this.baseUrl}/chat/stats`);
  }

  // Image endpoints
  createImage(prompt: string): Observable<ApiResponse<ImageRequest>> {
    return this.http.post<ApiResponse<ImageRequest>>(`${this.baseUrl}/image/create`, { prompt });
  }

  getAllImages(): Observable<ApiResponse<ImageRequest[]>> {
    return this.http.get<ApiResponse<ImageRequest[]>>(`${this.baseUrl}/image/all`);
  }

  getImageById(id: string): Observable<ApiResponse<ImageRequest>> {
    return this.http.get<ApiResponse<ImageRequest>>(`${this.baseUrl}/image/${id}`);
  }

  updateImage(id: string, prompt: string): Observable<ApiResponse<ImageRequest>> {
    return this.http.put<ApiResponse<ImageRequest>>(`${this.baseUrl}/image/${id}`, { prompt });
  }

  deleteImage(id: string): Observable<ApiResponse<string>> {
    return this.http.delete<ApiResponse<string>>(`${this.baseUrl}/image/${id}`);
  }
}