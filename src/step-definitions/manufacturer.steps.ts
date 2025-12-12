import { When, Then } from '@cucumber/cucumber';
import { CustomWorld } from './common.steps';
import { config } from '../config/config';
import { Manufacturer } from '../types/api.types';

When('I get all manufacturers', async function (this: CustomWorld) {
  this.response = await this.baseTest.apiClient.get(config.MANUFACTURER_ENDPOINT);
  try {
    this.responseBody = await this.response.json();
  } catch (error) {
    const text = await this.response.text();
    console.error('Failed to parse JSON response:', text);
  }
});

When('I search manufacturers by {string} {string}', async function (this: CustomWorld, field: string, value: string) {
  const url = `${config.MANUFACTURER_ENDPOINT}?${field}=${encodeURIComponent(value)}`;
  this.response = await this.baseTest.apiClient.get(url);
  try {
    this.responseBody = await this.response.json();
  } catch (error) {
    const text = await this.response.text();
    console.error('Failed to parse JSON response:', text);
  }
});

When('I get manufacturer by id {int}', async function (this: CustomWorld, id: number) {
  this.response = await this.baseTest.apiClient.get(`${config.MANUFACTURER_ENDPOINT}${id}/`);
  try {
    this.responseBody = await this.response.json();
  } catch (error) {
    const text = await this.response.text();
    console.error('Failed to parse JSON response:', text);
  }
});

When('I create a new manufacturer with the following details:', async function (this: CustomWorld, dataTable: any) {
  const row = dataTable.hashes()[0];
  const manufacturerData: Manufacturer = {
    manufacturer_name: row.manufacturer_name || `Manufacturer_${Math.floor(Math.random() * 1000000)}`,
    email: row.email || `manufacturer_${Math.floor(Math.random() * 1000000)}@example.com`,
    phone: row.phone || '+1-555-987-6543',
    address: row.address || '123 Industrial Road',
    city: row.city || 'Austin',
    state: row.state || 'Texas',
    zip_code: row.zip_code || '73301',
    country: row.country || 'USA',
    active_status: row.active_status !== undefined ? row.active_status === 'true' : true,
  };
  
  this.response = await this.baseTest.apiClient.post(config.MANUFACTURER_ENDPOINT, manufacturerData);
  try {
    this.responseBody = await this.response.json();
    if (this.responseBody.manufacturer_id) {
      this.createdManufacturerId = this.responseBody.manufacturer_id;
    }
  } catch (error) {
    const text = await this.response.text();
    console.error('Failed to parse JSON response:', text);
  }
});

When('I update manufacturer with id {int}', async function (this: CustomWorld, id: number) {
  const manufacturerData: Manufacturer = {
    manufacturer_name: `Updated_Manufacturer_${Math.floor(Math.random() * 1000000)}`,
    email: `updated_${Math.floor(Math.random() * 1000000)}@example.com`,
    phone: '+1-555-987-6543',
    address: '123 Industrial Road',
    city: 'Austin',
    state: 'Texas',
    zip_code: '73301',
    country: 'USA',
    active_status: true,
  };
  
  this.response = await this.baseTest.apiClient.put(`${config.MANUFACTURER_ENDPOINT}${id}/`, manufacturerData);
  try {
    this.responseBody = await this.response.json();
  } catch (error) {
    const text = await this.response.text();
    console.error('Failed to parse JSON response:', text);
  }
});

When('I delete manufacturer with id {int}', async function (this: CustomWorld, id: number) {
  this.response = await this.baseTest.apiClient.delete(`${config.MANUFACTURER_ENDPOINT}${id}/`);
  try {
    this.responseBody = await this.response.json();
  } catch (error) {
    // DELETE may not return JSON
  }
});

Then('the manufacturer response should contain data', async function (this: CustomWorld) {
  if (!this.responseBody) {
    throw new Error('No response body available');
  }
  
  const hasData = 
    this.responseBody.data ||
    this.responseBody.results ||
    this.responseBody.items ||
    this.responseBody.manufacturers ||
    this.responseBody.manufacturer ||
    this.responseBody.manufacturer_id ||
    Array.isArray(this.responseBody);
  
  if (!hasData) {
    console.log('Response body:', JSON.stringify(this.responseBody, null, 2));
    throw new Error('Manufacturer data not found in response');
  }
});
