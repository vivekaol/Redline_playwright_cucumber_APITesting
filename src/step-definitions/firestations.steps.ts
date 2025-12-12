import { When, Then } from '@cucumber/cucumber';
import { CustomWorld } from './common.steps';
import { config } from '../config/config';
import { FireStation } from '../types/api.types';

When('I get all firestations', async function (this: CustomWorld) {
  this.response = await this.baseTest.apiClient.get(config.FIRESTATION_ENDPOINT);
  try {
    this.responseBody = await this.response.json();
  } catch (error) {
    const text = await this.response.text();
    console.error('Failed to parse JSON response:', text);
  }
});

When('I search firestations by {string} {string}', async function (this: CustomWorld, field: string, value: string) {
  const url = `${config.FIRESTATION_ENDPOINT}?${field}=${encodeURIComponent(value)}`;
  this.response = await this.baseTest.apiClient.get(url);
  try {
    this.responseBody = await this.response.json();
  } catch (error) {
    const text = await this.response.text();
    console.error('Failed to parse JSON response:', text);
  }
});

When('I get firestation by id {int}', async function (this: CustomWorld, id: number) {
  this.response = await this.baseTest.apiClient.get(`${config.FIRESTATION_ENDPOINT}${id}`);
  try {
    this.responseBody = await this.response.json();
  } catch (error) {
    const text = await this.response.text();
    console.error('Failed to parse JSON response:', text);
  }
});

When('I get firestation by franchise id {int}', async function (this: CustomWorld, franchiseId: number) {
  this.response = await this.baseTest.apiClient.get(`${config.FIRESTATION_ENDPOINT}franchise/${franchiseId}`);
  try {
    this.responseBody = await this.response.json();
  } catch (error) {
    const text = await this.response.text();
    console.error('Failed to parse JSON response:', text);
  }
});

When('I create a new firestation with the following details:', async function (this: CustomWorld, dataTable: any) {
  const row = dataTable.hashes()[0];
  const firestationData: FireStation = {
    franchise_id: parseInt(row.franchise_id) || 1,
    fire_station_name: row.fire_station_name || `FireStation_${Math.floor(Math.random() * 1000000)}`,
    email: row.email || `firestation_${Math.floor(Math.random() * 1000000)}@example.com`,
    phone: row.phone || '+1-555-123-4567',
    address: row.address || '123 Main Street',
    city: row.city || 'Metropolis',
    state: row.state || 'StateName',
    zip_code: row.zip_code || '12345',
    country: row.country || 'CountryName',
    latitude: row.latitude || '40.7128',
    longitude: row.longitude || '-74.0060',
    active_status: row.active_status !== undefined ? row.active_status === 'true' : true,
  };
  
  this.response = await this.baseTest.apiClient.post(config.FIRESTATION_ENDPOINT, firestationData);
  try {
    this.responseBody = await this.response.json();
    if (this.responseBody.firestation_id) {
      this.createdFirestationId = this.responseBody.firestation_id;
    }
  } catch (error) {
    const text = await this.response.text();
    console.error('Failed to parse JSON response:', text);
  }
});

When('I update firestation with id {int}', async function (this: CustomWorld, id: number) {
  const firestationData: FireStation = {
    franchise_id: 1,
    fire_station_name: `Updated_FireStation_${Math.floor(Math.random() * 1000000)}`,
    email: `updated_${Math.floor(Math.random() * 1000000)}@example.com`,
    phone: '+1-555-123-4567',
    address: '123 Main Street',
    city: 'Metropolis',
    state: 'StateName',
    zip_code: '12345',
    country: 'CountryName',
    latitude: '40.7128',
    longitude: '-74.0060',
    active_status: true,
  };
  
  this.response = await this.baseTest.apiClient.put(`${config.FIRESTATION_ENDPOINT}${id}/`, firestationData);
  try {
    this.responseBody = await this.response.json();
  } catch (error) {
    const text = await this.response.text();
    console.error('Failed to parse JSON response:', text);
  }
});

Then('the firestation response should contain data', async function (this: CustomWorld) {
  if (!this.responseBody) {
    throw new Error('No response body available');
  }
  
  const hasData = 
    this.responseBody.data ||
    this.responseBody.results ||
    this.responseBody.items ||
    this.responseBody.firestations ||
    this.responseBody.firestation ||
    Array.isArray(this.responseBody);
  
  if (!hasData) {
    console.log('Response body:', JSON.stringify(this.responseBody, null, 2));
    throw new Error('Firestation data not found in response');
  }
});
