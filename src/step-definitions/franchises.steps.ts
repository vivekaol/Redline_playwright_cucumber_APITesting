import { Given, When, Then } from '@cucumber/cucumber';
import { CustomWorld } from './common.steps';
import { config } from '../config/config';
import { Franchise } from '../types/api.types';

When('I get all franchises', async function (this: CustomWorld) {
  this.response = await this.baseTest.apiClient.get(config.FRANCHISE_ENDPOINT);
  try {
    this.responseBody = await this.response.json();
  } catch (error) {
    const text = await this.response.text();
    console.error('Failed to parse JSON response:', text);
  }
});

When('I search franchises by {string} {string}', async function (this: CustomWorld, field: string, value: string) {
  const url = `${config.FRANCHISE_ENDPOINT}?${field}=${encodeURIComponent(value)}`;
  this.response = await this.baseTest.apiClient.get(url);
  try {
    this.responseBody = await this.response.json();
  } catch (error) {
    const text = await this.response.text();
    console.error('Failed to parse JSON response:', text);
  }
});

When('I get franchise by id {int}', async function (this: CustomWorld, id: number) {
  this.response = await this.baseTest.apiClient.get(`${config.FRANCHISE_ENDPOINT}${id}`);
  try {
    this.responseBody = await this.response.json();
  } catch (error) {
    const text = await this.response.text();
    console.error('Failed to parse JSON response:', text);
  }
});

When('I create a new franchise with the following details:', async function (this: CustomWorld, dataTable: any) {
  const row = dataTable.hashes()[0];
  const franchiseData: Franchise = {
    franchise_name: row.franchise_name || `Demo_Franchise_${Math.floor(Math.random() * 1000000)}`,
    email: row.email || `franchise_${Math.floor(Math.random() * 1000000)}@example.com`,
    phone: row.phone || '+1-555-123-4567',
    address: row.address || '123 Main Street',
    city: row.city || 'Sample City',
    zip_code: row.zip_code || '12345',
    state: row.state || 'Sample State',
    country: row.country || 'Sample Country',
    latitude: row.latitude || '40.7128',
    longitude: row.longitude || '-74.0060',
    active_status: row.active_status !== undefined ? row.active_status === 'true' : true,
  };
  
  this.response = await this.baseTest.apiClient.post(config.FRANCHISE_ENDPOINT, franchiseData);
  try {
    this.responseBody = await this.response.json();
    if (this.responseBody.franchise_id) {
      this.createdFranchiseId = this.responseBody.franchise_id;
    }
  } catch (error) {
    const text = await this.response.text();
    console.error('Failed to parse JSON response:', text);
  }
});

When('I update franchise with id {int}', async function (this: CustomWorld, id: number) {
  const franchiseData: Franchise = {
    franchise_name: `Updated_Franchise_${Math.floor(Math.random() * 1000000)}`,
    email: `updated_${Math.floor(Math.random() * 1000000)}@example.com`,
    phone: '+1-555-123-4567',
    address: '123 Main Street',
    city: 'Sample City',
    zip_code: '12345',
    state: 'Sample State',
    country: 'Sample Country',
    latitude: '40.7128',
    longitude: '-74.0060',
    active_status: true,
  };
  
  this.response = await this.baseTest.apiClient.put(`${config.FRANCHISE_ENDPOINT}${id}/`, franchiseData);
  try {
    this.responseBody = await this.response.json();
  } catch (error) {
    const text = await this.response.text();
    console.error('Failed to parse JSON response:', text);
  }
});

When('I delete franchise with id {int}', async function (this: CustomWorld, id: number) {
  this.response = await this.baseTest.apiClient.delete(`${config.FRANCHISE_ENDPOINT}${id}/`);
  try {
    this.responseBody = await this.response.json();
  } catch (error) {
    // DELETE may not return JSON
  }
});

Then('the franchise response should contain data', async function (this: CustomWorld) {
  if (!this.responseBody) {
    throw new Error('No response body available');
  }
  
  const hasData = 
    this.responseBody.data ||
    this.responseBody.results ||
    this.responseBody.items ||
    this.responseBody.franchises ||
    this.responseBody.franchise ||
    Array.isArray(this.responseBody);
  
  if (!hasData) {
    console.log('Response body:', JSON.stringify(this.responseBody, null, 2));
    throw new Error('Franchise data not found in response');
  }
});
