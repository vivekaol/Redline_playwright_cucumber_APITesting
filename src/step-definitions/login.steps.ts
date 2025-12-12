import { Given, When, Then } from '@cucumber/cucumber';
import { CustomWorld } from './common.steps';
import { config } from '../config/config';

Given('I am logged in as a corporate user', async function (this: CustomWorld) {
  this.accessToken = await this.baseTest.getAccessToken();
  this.baseTest.apiClient.setAccessToken(this.accessToken);
});

Given('I am logged in as a franchise user', async function (this: CustomWorld) {
  this.accessToken = await this.baseTest.getAccessTokenForUser(
    config.FRANCHISE_USERNAME,
    config.PASSWORD
  );
  this.baseTest.apiClient.setAccessToken(this.accessToken);
});

When('I login with email {string} and password {string}', async function (
  this: CustomWorld,
  email: string,
  password: string
) {
  // Make the API call to get response
  this.response = await this.baseTest.apiClient.post(config.LOGIN_ENDPOINT, {
    email,
    password,
  });
  try {
    this.responseBody = await this.response.json();
  } catch (error) {
    const text = await this.response.text();
    console.error('Failed to parse JSON response:', text);
    throw new Error(`Failed to parse response as JSON: ${error}. Response: ${text.substring(0, 200)}`);
  }
  // Also set the access token if login was successful
  if (this.responseBody && this.responseBody.access_token) {
    this.accessToken = this.responseBody.access_token;
    this.baseTest.apiClient.setAccessToken(this.accessToken);
  }
});

When('I login as a corporate user', async function (this: CustomWorld) {
  this.response = await this.baseTest.apiClient.post(config.LOGIN_ENDPOINT, {
    email: config.CORPORATE_USERNAME,
    password: config.PASSWORD,
  });
  this.responseBody = await this.response.json();
});

When('I login as a franchise user', async function (this: CustomWorld) {
  this.response = await this.baseTest.apiClient.post(config.LOGIN_ENDPOINT, {
    email: config.FRANCHISE_USERNAME,
    password: config.PASSWORD,
  });
  this.responseBody = await this.response.json();
});

When('I login as a fire station user', async function (this: CustomWorld) {
  this.response = await this.baseTest.apiClient.post(config.LOGIN_ENDPOINT, {
    email: config.CORPORATE_USERNAME,
    password: config.PASSWORD,
  });
  this.responseBody = await this.response.json();
});

Then('I should receive an access token', async function (this: CustomWorld) {
  if (!this.responseBody || !this.responseBody.access_token) {
    throw new Error('Access token not found in response');
  }
  this.accessToken = this.responseBody.access_token;
  console.log('Access Token:', this.accessToken);
});

Then('the login response status should be {string}', async function (
  this: CustomWorld,
  expectedStatus: string
) {
  const actualStatus = this.responseBody?.status;
  const statusString = actualStatus ? 'true' : 'false';
  if (statusString !== expectedStatus) {
    throw new Error(`Expected status ${expectedStatus}, but got ${statusString}`);
  }
});

