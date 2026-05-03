import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { ApiService } from './api.service';

describe('ApiService', () => {
  let service: ApiService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [ApiService]
    });
    service = TestBed.inject(ApiService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should create a chat', () => {
    const mockChat = { id: '1', prompt: 'test', response: 'response', createdAt: new Date().toISOString(), active: true };
    const mockResponse = { success: true, message: 'success', data: mockChat };

    service.createChat('test').subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne('http://localhost:8080/chat/create');
    expect(req.request.method).toBe('POST');
    req.flush(mockResponse);
  });

  it('should get all chats', () => {
    const mockResponse = { success: true, message: 'success', data: [] };

    service.getAllChats().subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne('http://localhost:8080/chat/all');
    expect(req.request.method).toBe('GET');
    req.flush(mockResponse);
  });

  it('should update a chat', () => {
    const mockChat = { id: '1', prompt: 'updated', response: 'response', createdAt: new Date().toISOString(), active: true };
    const mockResponse = { success: true, message: 'success', data: mockChat };

    service.updateChat('1', 'updated').subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne('http://localhost:8080/chat/1');
    expect(req.request.method).toBe('PUT');
    req.flush(mockResponse);
  });

  it('should delete a chat', () => {
    const mockResponse = { success: true, message: 'success', data: 'OK' };

    service.deleteChat('1').subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne('http://localhost:8080/chat/1');
    expect(req.request.method).toBe('DELETE');
    req.flush(mockResponse);
  });

  it('should create an image', () => {
    const mockImage = { id: '1', prompt: 'test', imageUrl: 'http://test.com/image.jpg', createdAt: new Date().toISOString(), active: true };
    const mockResponse = { success: true, message: 'success', data: mockImage };

    service.createImage('test').subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne('http://localhost:8080/image/create');
    expect(req.request.method).toBe('POST');
    req.flush(mockResponse);
  });

  it('should get all images', () => {
    const mockResponse = { success: true, message: 'success', data: [] };

    service.getAllImages().subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne('http://localhost:8080/image/all');
    expect(req.request.method).toBe('GET');
    req.flush(mockResponse);
  });

  it('should update an image', () => {
    const mockImage = { id: '1', prompt: 'updated', imageUrl: 'http://test.com/image.jpg', createdAt: new Date().toISOString(), active: true };
    const mockResponse = { success: true, message: 'success', data: mockImage };

    service.updateImage('1', 'updated').subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne('http://localhost:8080/image/1');
    expect(req.request.method).toBe('PUT');
    req.flush(mockResponse);
  });

  it('should delete an image', () => {
    const mockResponse = { success: true, message: 'success', data: 'OK' };

    service.deleteImage('1').subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne('http://localhost:8080/image/1');
    expect(req.request.method).toBe('DELETE');
    req.flush(mockResponse);
  });
});