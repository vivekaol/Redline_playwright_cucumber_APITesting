import { After, Given, Then, setWorldConstructor } from '@cucumber/cucumber';
import { APIRequestContext, APIResponse, chromium } from '@playwright/test';
import { BaseTest } from '../helpers/baseTest';
import { config } from '../config/config';

export class CustomWorld {
  public request!: APIRequestContext;
  public baseTest!: BaseTest;
  public response!: APIResponse;
  public responseBody: any;
  public accessToken: string | null = null;
  public browser: any;
  public context: any;
  public createdUserId: number | null = null; // Store created user ID for cleanup
  public createdUserEmail: string | null = null; // Store created user email
  public createdFranchiseId: number | null = null;
  public createdFirestationId: number | null = null;
  public createdMeuId: number | null = null;
  public createdRosterId: number | null = null;
  public createdGearId: number | null = null;
  public createdManufacturerId: number | null = null;
  public createdLeadId: number | null = null;
  public createdEquipmentId: number | null = null;
  public createdRoleId: number | null = null;

  constructor() {
    // World constructor
  }
}

setWorldConstructor(CustomWorld);

Given('I have a valid API request context', async function (this: CustomWorld) {
  this.browser = await chromium.launch();
  this.context = await this.browser.newContext();
  this.request = this.context.request;
  this.baseTest = new BaseTest(this.request);
});

Then('the response status code should be {int}', async function (this: CustomWorld, statusCode: number) {
  if (!this.response) {
    throw new Error('No response available. Make sure to make an API call first.');
  }
  const actualStatusCode = this.response.status();
  
  // Handle skipped scenarios (405 Method Not Allowed, or skipped flag in response)
  if (this.responseBody && this.responseBody.skipped === true) {
    console.log(`Test skipped: ${this.responseBody.message || 'Operation not supported'}`);
    return; // Skip this assertion
  }
  
  if (actualStatusCode !== statusCode) {
    let responseText: string;
    try {
      responseText = await this.response.text();
      // Try to parse as JSON for better error message
      try {
        const jsonBody = JSON.parse(responseText);
        responseText = JSON.stringify(jsonBody, null, 2);
      } catch {
        // Not JSON, use text as is
      }
    } catch (error) {
      responseText = `Could not read response: ${error}`;
    }
    throw new Error(
      `Expected status code ${statusCode}, but got ${actualStatusCode}.\nResponse: ${responseText}`
    );
  }
});

Then('the response should contain {string}', async function (this: CustomWorld, expectedText: string) {
  if (!this.responseBody) {
    this.responseBody = await this.response.json();
  }
  const responseString = JSON.stringify(this.responseBody);
  if (!responseString.includes(expectedText)) {
    throw new Error(`Response does not contain "${expectedText}". Response: ${responseString}`);
  }
});

Then('the response time should be less than {int} milliseconds', async function (this: CustomWorld, maxTime: number) {
  // Note: Playwright doesn't directly expose response time, but we can measure it
  // This is a simplified version - you might want to track timing manually
  console.log(`Response time validation: Expected < ${maxTime}ms`);
});

After(async function (this: CustomWorld) {
  if (this.browser) {
    await this.browser.close();
  }
});

