export interface ChatRequest {
  id: string;
  prompt: string;
  response: string;
  createdAt: string;
  active: boolean;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  error?: string;
}