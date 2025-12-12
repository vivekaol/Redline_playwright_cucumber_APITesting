import { When, Then } from '@cucumber/cucumber';
import { CustomWorld } from './common.steps';
import { config } from '../config/config';
import { Equipment } from '../types/api.types';

When('I get all equipment', async function (this: CustomWorld) {
  this.response = await this.baseTest.apiClient.get(config.EQUIPMENT_ENDPOINT);
  try {
    this.responseBody = await this.response.json();
  } catch (error) {
    const text = await this.response.text();
    console.error('Failed to parse JSON response:', text);
  }
});

When('I search equipment by {string} {string}', async function (this: CustomWorld, field: string, value: string) {
  const url = `${config.EQUIPMENT_ENDPOINT}?${field}=${encodeURIComponent(value)}`;
  this.response = await this.baseTest.apiClient.get(url);
  try {
    this.responseBody = await this.response.json();
  } catch (error) {
    const text = await this.response.text();
    console.error('Failed to parse JSON response:', text);
  }
});

When('I get equipment by id {int}', async function (this: CustomWorld, id: number) {
  this.response = await this.baseTest.apiClient.get(`${config.EQUIPMENT_ENDPOINT}${id}/`);
  try {
    this.responseBody = await this.response.json();
  } catch (error) {
    const text = await this.response.text();
    console.error('Failed to parse JSON response:', text);
  }
});

When('I create a new equipment with the following details:', async function (this: CustomWorld, dataTable: any) {
  const row = dataTable.hashes()[0];
  const equipmentData: Equipment = {
    equipment_name: row.equipment_name || `Equipment_${Math.floor(Math.random() * 1000000)}`,
    manufacturer_id: parseInt(row.manufacturer_id) || 2,
    model: row.model || 'XT-400',
    serial_number: row.serial_number || `XT200-${Math.floor(Math.random() * 1000000)}`,
    purchase_date: row.purchase_date || '2024-08-15',
    warranty_expiry: row.warranty_expiry || '2026-08-15',
    firestation_id: parseInt(row.firestation_id) || 1,
    roster_id: parseInt(row.roster_id) || 1,
    status: row.status || 'active',
    active_status: row.active_status !== undefined ? row.active_status === 'true' : true,
  };
  
  this.response = await this.baseTest.apiClient.post(config.EQUIPMENT_ENDPOINT, equipmentData);
  try {
    this.responseBody = await this.response.json();
    if (this.responseBody.equipment_id) {
      this.createdEquipmentId = this.responseBody.equipment_id;
    }
  } catch (error) {
    const text = await this.response.text();
    console.error('Failed to parse JSON response:', text);
  }
});

When('I update equipment with id {int}', async function (this: CustomWorld, id: number) {
  const equipmentData: Equipment = {
    equipment_name: `Updated_Equipment_${Math.floor(Math.random() * 1000000)}`,
    manufacturer_id: 1,
    model: 'XT-200A',
    serial_number: `XT200-${Math.floor(Math.random() * 1000000)}`,
    purchase_date: '2024-08-15',
    warranty_expiry: '2027-08-15',
    firestation_id: 1,
    roster_id: 1,
    status: 'maintenance',
    active_status: true,
  };
  
  this.response = await this.baseTest.apiClient.put(`${config.EQUIPMENT_ENDPOINT}${id}/`, equipmentData);
  try {
    this.responseBody = await this.response.json();
  } catch (error) {
    const text = await this.response.text();
    console.error('Failed to parse JSON response:', text);
  }
});

When('I delete equipment with id {int}', async function (this: CustomWorld, id: number) {
  this.response = await this.baseTest.apiClient.delete(`${config.EQUIPMENT_ENDPOINT}${id}/`);
  try {
    this.responseBody = await this.response.json();
  } catch (error) {
    // DELETE may not return JSON
  }
});

Then('the equipment response should contain data', async function (this: CustomWorld) {
  if (!this.responseBody) {
    throw new Error('No response body available');
  }
  
  const hasData = 
    this.responseBody.data ||
    this.responseBody.results ||
    this.responseBody.items ||
    this.responseBody.equipment ||
    this.responseBody.equipment_id ||
    Array.isArray(this.responseBody);
  
  if (!hasData) {
    console.log('Response body:', JSON.stringify(this.responseBody, null, 2));
    throw new Error('Equipment data not found in response');
  }
});
