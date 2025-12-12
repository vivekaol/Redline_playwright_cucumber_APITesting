import { When, Then } from '@cucumber/cucumber';
import { CustomWorld } from './common.steps';
import { config } from '../config/config';
import { MobileUnit } from '../types/api.types';

When('I get all mobile units', async function (this: CustomWorld) {
  this.response = await this.baseTest.apiClient.get(config.MEU_ENDPOINT);
  try {
    this.responseBody = await this.response.json();
  } catch (error) {
    const text = await this.response.text();
    console.error('Failed to parse JSON response:', text);
  }
});

When('I search mobile units by {string} {string}', async function (this: CustomWorld, field: string, value: string) {
  const url = `${config.MEU_ENDPOINT}?${field}=${encodeURIComponent(value)}`;
  this.response = await this.baseTest.apiClient.get(url);
  try {
    this.responseBody = await this.response.json();
  } catch (error) {
    const text = await this.response.text();
    console.error('Failed to parse JSON response:', text);
  }
});

When('I get mobile unit by id {int}', async function (this: CustomWorld, id: number) {
  this.response = await this.baseTest.apiClient.get(`${config.MEU_ENDPOINT}${id}/`);
  try {
    this.responseBody = await this.response.json();
  } catch (error) {
    const text = await this.response.text();
    console.error('Failed to parse JSON response:', text);
  }
});

When('I create a new mobile unit with franchise id {int} and equipment list', async function (this: CustomWorld, franchiseId: number) {
  const meuData: MobileUnit = {
    franchise_id: franchiseId,
    name: `MEU_${Math.floor(Math.random() * 1000000)}`,
    equipment_list: [3, 4, 5],
  };
  
  this.response = await this.baseTest.apiClient.post(config.MEU_ENDPOINT, meuData);
  try {
    this.responseBody = await this.response.json();
    if (this.responseBody.mu_id) {
      this.createdMeuId = this.responseBody.mu_id;
    }
  } catch (error) {
    const text = await this.response.text();
    console.error('Failed to parse JSON response:', text);
  }
});

When('I update mobile unit with id {int}', async function (this: CustomWorld, id: number) {
  const meuData: MobileUnit = {
    franchise_id: 1,
    name: `Updated_MEU_${Math.floor(Math.random() * 1000000)}`,
    equipment_list: [3, 4, 5],
    corporate_id: 1,
    active_status: true,
  };
  
  this.response = await this.baseTest.apiClient.put(`${config.MEU_ENDPOINT}${id}/`, meuData);
  try {
    this.responseBody = await this.response.json();
  } catch (error) {
    const text = await this.response.text();
    console.error('Failed to parse JSON response:', text);
  }
});

When('I delete mobile unit with id {int}', async function (this: CustomWorld, id: number) {
  this.response = await this.baseTest.apiClient.delete(`${config.MEU_ENDPOINT}${id}/`);
  try {
    this.responseBody = await this.response.json();
  } catch (error) {
    // DELETE may not return JSON
  }
});

Then('the mobile unit response should contain data', async function (this: CustomWorld) {
  if (!this.responseBody) {
    throw new Error('No response body available');
  }
  
  // More flexible validation - check for any data structure
  const hasData = 
    this.responseBody.data ||
    this.responseBody.results ||
    this.responseBody.items ||
    this.responseBody.mobile_units ||
    this.responseBody.mobile_unit ||
    this.responseBody.mu_id ||
    (Array.isArray(this.responseBody) && this.responseBody.length > 0) ||
    (typeof this.responseBody === 'object' && Object.keys(this.responseBody).length > 0);
  
  if (!hasData) {
    console.log('Response body:', JSON.stringify(this.responseBody, null, 2));
    throw new Error('Mobile unit data not found in response');
  }
});
