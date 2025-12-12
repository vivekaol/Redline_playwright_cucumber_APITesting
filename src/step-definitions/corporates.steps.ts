import { When, Then } from '@cucumber/cucumber';
import { CustomWorld } from './common.steps';
import { config } from '../config/config';
import { Corporate } from '../types/api.types';

When('I get all corporates', async function (this: CustomWorld) {
  this.response = await this.baseTest.apiClient.get(config.CORPORATES_ENDPOINT);
  try {
    this.responseBody = await this.response.json();
  } catch (error) {
    const text = await this.response.text();
    console.error('Failed to parse JSON response:', text);
    throw new Error(`Failed to parse response as JSON: ${error}. Response: ${text.substring(0, 200)}`);
  }
});

When('I search corporates by state {string}', async function (this: CustomWorld, state: string) {
  this.response = await this.baseTest.apiClient.get(config.CORPORATES_ENDPOINT, { state });
  try {
    this.responseBody = await this.response.json();
  } catch (error) {
    const text = await this.response.text();
    console.error('Failed to parse JSON response:', text);
    throw new Error(`Failed to parse response as JSON: ${error}. Response: ${text.substring(0, 200)}`);
  }
});

When('I create a new corporate with the following details:', async function (
  this: CustomWorld,
  dataTable: any
) {
  const corporateData: Corporate = dataTable.hashes()[0];
  this.response = await this.baseTest.apiClient.post(config.CORPORATES_ENDPOINT, corporateData);
  try {
    this.responseBody = await this.response.json();
  } catch (error) {
    const text = await this.response.text();
    console.error('Failed to parse JSON response:', text);
    throw new Error(`Failed to parse response as JSON: ${error}. Response: ${text.substring(0, 200)}`);
  }
});

When('I update corporate with id {int}', async function (this: CustomWorld, id: number) {
  const updateData: Corporate = {
    franchise_name: 'testing Corporates',
    email: 'sample@email.com',
    phone: '+1234567890',
    address: '123 Main Street',
    city: 'Sample City',
    zip_code: '12345',
    state: 'Sample State',
    country: 'Sample Country',
    latitude: '40.7128',
    longitude: '-74.0060',
    active_status: true,
  };
  this.response = await this.baseTest.apiClient.put(`${config.CORPORATES_ENDPOINT}${id}/`, updateData);
  
  // Check if response is HTML (404 page)
  const contentType = this.response.headers()['content-type'] || '';
  if (contentType.includes('text/html')) {
    const text = await this.response.text();
    throw new Error(`Received HTML response (likely 404). Response: ${text.substring(0, 200)}`);
  }
  
  try {
    this.responseBody = await this.response.json();
  } catch (error) {
    const text = await this.response.text();
    console.error('Failed to parse JSON response:', text);
    throw new Error(`Failed to parse response as JSON: ${error}. Response: ${text.substring(0, 200)}`);
  }
});

Then('the corporate response should contain data', async function (this: CustomWorld) {
  // More flexible validation - check for various response structures
  if (!this.responseBody) {
    throw new Error('Corporate data not found in response. Response body is empty.');
  }
  
  // Check if it's an array
  if (Array.isArray(this.responseBody)) {
    return; // Valid - it's an array of corporates
  }
  
  // Check if it has a corporates property (plural - for arrays)
  if (this.responseBody.corporates && Array.isArray(this.responseBody.corporates)) {
    return; // Valid - corporates array in response
  }
  
  // Check if it has a corporate property (singular - for single corporate)
  if (this.responseBody.corporate && typeof this.responseBody.corporate === 'object') {
    return; // Valid - single corporate object in response
  }
  
  // Check if it has a data property
  if (this.responseBody.data) {
    return; // Valid - data is in data property
  }
  
  // Check if it has results property (common in paginated responses)
  if (this.responseBody.results) {
    return; // Valid - data is in results property
  }
  
  // Check if it has items property
  if (this.responseBody.items) {
    return; // Valid - data is in items property
  }
  
  // If none of the above, log the actual structure for debugging
  console.log('Response structure:', JSON.stringify(this.responseBody, null, 2));
  throw new Error(`Corporate data not found in response. Response structure: ${JSON.stringify(this.responseBody).substring(0, 200)}`);
});

