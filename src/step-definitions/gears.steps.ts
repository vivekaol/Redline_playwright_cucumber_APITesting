import { When, Then } from '@cucumber/cucumber';
import { CustomWorld } from './common.steps';
import { config } from '../config/config';
import { Gear } from '../types/api.types';

When('I get all gears', async function (this: CustomWorld) {
  this.response = await this.baseTest.apiClient.get(config.GEAR_ENDPOINT);
  try {
    this.responseBody = await this.response.json();
  } catch (error) {
    const text = await this.response.text();
    console.error('Failed to parse JSON response:', text);
  }
});

When('I search gears by {string} {string}', async function (this: CustomWorld, field: string, value: string) {
  const url = `${config.GEAR_ENDPOINT}?${field}=${encodeURIComponent(value)}`;
  this.response = await this.baseTest.apiClient.get(url);
  try {
    this.responseBody = await this.response.json();
  } catch (error) {
    const text = await this.response.text();
    console.error('Failed to parse JSON response:', text);
  }
});

When('I get gear by id {int}', async function (this: CustomWorld, id: number) {
  this.response = await this.baseTest.apiClient.get(`${config.GEAR_ENDPOINT}${id}/`);
  try {
    this.responseBody = await this.response.json();
  } catch (error) {
    const text = await this.response.text();
    console.error('Failed to parse JSON response:', text);
  }
});

When('I get gears by roster id {int}', async function (this: CustomWorld, rosterId: number) {
  this.response = await this.baseTest.apiClient.get(`${config.GEAR_ENDPOINT}roster/${rosterId}/`);
  try {
    this.responseBody = await this.response.json();
  } catch (error) {
    const text = await this.response.text();
    console.error('Failed to parse JSON response:', text);
  }
});

When('I get gears by firestation id {int}', async function (this: CustomWorld, firestationId: number) {
  this.response = await this.baseTest.apiClient.get(`${config.GEAR_ENDPOINT}firestation/${firestationId}/`);
  try {
    this.responseBody = await this.response.json();
  } catch (error) {
    const text = await this.response.text();
    console.error('Failed to parse JSON response:', text);
  }
});

When('I scan gear by serial number {string}', async function (this: CustomWorld, serialNumber: string) {
  this.response = await this.baseTest.apiClient.get(`${config.SCAN_GEAR_ENDPOINT}${serialNumber}/`);
  try {
    this.responseBody = await this.response.json();
  } catch (error) {
    const text = await this.response.text();
    console.error('Failed to parse JSON response:', text);
  }
});

When('I search gear by firestation id {int}', async function (this: CustomWorld, firestationId: number) {
  this.response = await this.baseTest.apiClient.get(`${config.SEARCH_GEAR_ENDPOINT}${firestationId}/`);
  try {
    this.responseBody = await this.response.json();
  } catch (error) {
    const text = await this.response.text();
    console.error('Failed to parse JSON response:', text);
  }
});

When('I get gear types', async function (this: CustomWorld) {
  this.response = await this.baseTest.apiClient.get(config.GEAR_TYPES_ENDPOINT);
  try {
    this.responseBody = await this.response.json();
  } catch (error) {
    const text = await this.response.text();
    console.error('Failed to parse JSON response:', text);
  }
});

When('I get gear status', async function (this: CustomWorld) {
  this.response = await this.baseTest.apiClient.get(config.GEAR_STATUS_ENDPOINT);
  try {
    this.responseBody = await this.response.json();
  } catch (error) {
    const text = await this.response.text();
    console.error('Failed to parse JSON response:', text);
  }
});

When('I get gear findings by id {int}', async function (this: CustomWorld, id: number) {
  this.response = await this.baseTest.apiClient.get(`${config.GEAR_FINDINGS_ENDPOINT}${id}/`);
  try {
    this.responseBody = await this.response.json();
  } catch (error) {
    const text = await this.response.text();
    console.error('Failed to parse JSON response:', text);
  }
});

When('I create a new gear with the following details:', async function (this: CustomWorld, dataTable: any) {
  const row = dataTable.hashes()[0];
  const gearData: Gear = {
    gear_name: row.gear_name || `Gear_${Math.floor(Math.random() * 1000000)}`,
    manufacturer_id: parseInt(row.manufacturer_id) || 12,
    firestation_id: parseInt(row.firestation_id) || 10,
    roster_id: parseInt(row.roster_id) || 7,
    serial_number: row.serial_number || `SN-${Math.floor(Math.random() * 1000000)}`,
    status: row.status || 'in_service',
    active_status: row.active_status !== undefined ? row.active_status === 'true' : true,
  };
  
  this.response = await this.baseTest.apiClient.post(config.GEAR_ENDPOINT, gearData);
  try {
    this.responseBody = await this.response.json();
    if (this.responseBody.gear_id) {
      this.createdGearId = this.responseBody.gear_id;
    }
  } catch (error) {
    const text = await this.response.text();
    console.error('Failed to parse JSON response:', text);
  }
});

When('I update gear with id {int}', async function (this: CustomWorld, id: number) {
  const gearData: Gear = {
    gear_name: `Updated_Gear_${Math.floor(Math.random() * 1000000)}`,
    manufacturer_id: 12,
    firestation_id: 10,
    roster_id: 7,
    serial_number: `SN-${Math.floor(Math.random() * 1000000)}`,
    status: 'in_service',
    active_status: true,
  };
  
  this.response = await this.baseTest.apiClient.put(`${config.GEAR_ENDPOINT}${id}/`, gearData);
  try {
    this.responseBody = await this.response.json();
  } catch (error) {
    const text = await this.response.text();
    console.error('Failed to parse JSON response:', text);
  }
});

When('I delete gear with id {int}', async function (this: CustomWorld, id: number) {
  this.response = await this.baseTest.apiClient.delete(`${config.GEAR_ENDPOINT}${id}/`);
  try {
    this.responseBody = await this.response.json();
  } catch (error) {
    // DELETE may not return JSON
  }
});

Then('the gear response should contain data', async function (this: CustomWorld) {
  if (!this.responseBody) {
    throw new Error('No response body available');
  }
  
  const hasData = 
    this.responseBody.data ||
    this.responseBody.results ||
    this.responseBody.items ||
    this.responseBody.gears ||
    this.responseBody.gear ||
    this.responseBody.gear_id ||
    Array.isArray(this.responseBody);
  
  if (!hasData) {
    console.log('Response body:', JSON.stringify(this.responseBody, null, 2));
    throw new Error('Gear data not found in response');
  }
});
