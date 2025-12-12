import { APIRequestContext } from '@playwright/test';
import { ApiClient } from './apiClient';
import { config } from '../config/config';

export class BaseTest {
  protected apiClient: ApiClient;

  constructor(request: APIRequestContext) {
    this.apiClient = new ApiClient(request);
  }

  async getAccessToken(): Promise<string> {
    return await this.apiClient.login(config.CORPORATE_USERNAME, config.PASSWORD);
  }

  async getAccessTokenForUser(email: string, password: string): Promise<string> {
    return await this.apiClient.login(email, password);
  }
}

