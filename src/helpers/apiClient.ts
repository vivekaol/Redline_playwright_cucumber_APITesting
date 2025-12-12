import { APIRequestContext, APIResponse } from '@playwright/test';
import { config } from '../config/config';

export class ApiClient {
  private request: APIRequestContext;
  private baseURL: string;
  private accessToken: string | null = null;

  constructor(request: APIRequestContext) {
    this.request = request;
    this.baseURL = config.BASE_URL;
  }

  async login(email: string, password: string): Promise<string> {
    const response = await this.request.post(`${this.baseURL}${config.LOGIN_ENDPOINT}`, {
      headers: {
        'Content-Type': 'application/json',
      },
      data: {
        email,
        password,
      },
    });

    const responseBody = await response.json();
    
    if (response.status() === 200 && responseBody.status === true && responseBody.access_token) {
      this.accessToken = responseBody.access_token;
      console.log('Access Token:', this.accessToken);
      return this.accessToken;
    } else {
      throw new Error(`Login failed: ${JSON.stringify(responseBody)}`);
    }
  }

  getAccessToken(): string | null {
    return this.accessToken;
  }

  setAccessToken(token: string): void {
    this.accessToken = token;
  }

  async get(endpoint: string, params?: Record<string, string>): Promise<APIResponse> {
    const url = new URL(`${this.baseURL}${endpoint}`);
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        url.searchParams.append(key, value);
      });
    }

    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };

    if (this.accessToken) {
      headers['Authorization'] = `Bearer ${this.accessToken}`;
    }

    const response = await this.request.get(url.toString(), {
      headers,
    });

    return response;
  }

  async post(endpoint: string, data: any): Promise<APIResponse> {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };

    if (this.accessToken) {
      headers['Authorization'] = `Bearer ${this.accessToken}`;
    }

    const response = await this.request.post(`${this.baseURL}${endpoint}`, {
      headers,
      data,
    });

    return response;
  }

  async put(endpoint: string, data: any): Promise<APIResponse> {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };

    if (this.accessToken) {
      headers['Authorization'] = `Bearer ${this.accessToken}`;
    }

    const response = await this.request.put(`${this.baseURL}${endpoint}`, {
      headers,
      data,
    });

    return response;
  }

  async delete(endpoint: string): Promise<APIResponse> {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };

    if (this.accessToken) {
      headers['Authorization'] = `Bearer ${this.accessToken}`;
    }

    const response = await this.request.delete(`${this.baseURL}${endpoint}`, {
      headers,
    });

    return response;
  }

  async validateResponseTime(response: APIResponse, maxTime: number): Promise<void> {
    const responseTime = response.headers()['x-response-time'] 
      ? parseInt(response.headers()['x-response-time']) 
      : 0;
    
    if (responseTime > maxTime) {
      throw new Error(`Response time ${responseTime}ms exceeds maximum ${maxTime}ms`);
    }
  }
}

