import { When, Then } from '@cucumber/cucumber';
import { CustomWorld } from './common.steps';
import { config } from '../config/config';
import { Roster } from '../types/api.types';

When('I get all rosters', async function (this: CustomWorld) {
  this.response = await this.baseTest.apiClient.get(config.ROSTER_ENDPOINT);
  try {
    this.responseBody = await this.response.json();
  } catch (error) {
    const text = await this.response.text();
    console.error('Failed to parse JSON response:', text);
  }
});

When('I search rosters by {string} {string}', async function (this: CustomWorld, field: string, value: string) {
  const url = `${config.ROSTER_ENDPOINT}?${field}=${encodeURIComponent(value)}`;
  this.response = await this.baseTest.apiClient.get(url);
  try {
    this.responseBody = await this.response.json();
  } catch (error) {
    const text = await this.response.text();
    console.error('Failed to parse JSON response:', text);
  }
});

When('I get roster by id {int}', async function (this: CustomWorld, id: number) {
  this.response = await this.baseTest.apiClient.get(`${config.ROSTER_ENDPOINT}${id}`);
  try {
    this.responseBody = await this.response.json();
  } catch (error) {
    const text = await this.response.text();
    console.error('Failed to parse JSON response:', text);
  }
});

When('I get rosters by firestation id {int}', async function (this: CustomWorld, firestationId: number) {
  this.response = await this.baseTest.apiClient.get(`${config.ROSTER_ENDPOINT}firestation/${firestationId}/`);
  try {
    this.responseBody = await this.response.json();
  } catch (error) {
    const text = await this.response.text();
    console.error('Failed to parse JSON response:', text);
  }
});

When('I create a new roster with the following details:', async function (this: CustomWorld, dataTable: any) {
  const row = dataTable.hashes()[0];
  const rosterData: Roster = {
    firestation_id: parseInt(row.firestation_id) || 10,
    franchise_id: parseInt(row.franchise_id) || 1,
    first_name: row.first_name || `Roster_${Math.floor(Math.random() * 1000000)}`,
    middle_name: row.middle_name || 'M',
    last_name: row.last_name || 'Doe',
    email: row.email || `roster_${Math.floor(Math.random() * 1000000)}@fire.com`,
    phone: row.phone || '5551234567',
    active_status: row.active_status !== undefined ? row.active_status === 'true' : true,
  };
  
  this.response = await this.baseTest.apiClient.post(config.ROSTER_ENDPOINT, rosterData);
  try {
    this.responseBody = await this.response.json();
    if (this.responseBody.roster_id) {
      this.createdRosterId = this.responseBody.roster_id;
    }
  } catch (error) {
    const text = await this.response.text();
    console.error('Failed to parse JSON response:', text);
  }
});

When('I update roster with id {int}', async function (this: CustomWorld, id: number) {
  const rosterData: Roster = {
    firestation_id: 10,
    franchise_id: 1,
    first_name: `Updated_Roster_${Math.floor(Math.random() * 1000000)}`,
    middle_name: 'M',
    last_name: 'Doe',
    email: `updated_${Math.floor(Math.random() * 1000000)}@fire.com`,
    phone: '5551234567',
    active_status: true,
  };
  
  this.response = await this.baseTest.apiClient.put(`${config.ROSTER_ENDPOINT}${id}/`, rosterData);
  try {
    this.responseBody = await this.response.json();
  } catch (error) {
    const text = await this.response.text();
    console.error('Failed to parse JSON response:', text);
  }
});

When('I delete roster with id {int}', async function (this: CustomWorld, id: number) {
  this.response = await this.baseTest.apiClient.delete(`${config.ROSTER_ENDPOINT}${id}/`);
  try {
    this.responseBody = await this.response.json();
  } catch (error) {
    // DELETE may not return JSON
  }
});

Then('the roster response should contain data', async function (this: CustomWorld) {
  if (!this.responseBody) {
    throw new Error('No response body available');
  }
  
  const hasData = 
    this.responseBody.data ||
    this.responseBody.results ||
    this.responseBody.items ||
    this.responseBody.rosters ||
    this.responseBody.roster ||
    this.responseBody.roster_id ||
    Array.isArray(this.responseBody);
  
  if (!hasData) {
    console.log('Response body:', JSON.stringify(this.responseBody, null, 2));
    throw new Error('Roster data not found in response');
  }
});
