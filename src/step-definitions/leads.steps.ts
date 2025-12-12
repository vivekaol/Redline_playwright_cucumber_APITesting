import { When, Then } from '@cucumber/cucumber';
import { CustomWorld } from './common.steps';
import { config } from '../config/config';
import { Lead } from '../types/api.types';

When('I get all leads', async function (this: CustomWorld) {
  this.response = await this.baseTest.apiClient.get(config.LEADS_ENDPOINT);
  try {
    this.responseBody = await this.response.json();
  } catch (error) {
    const text = await this.response.text();
    console.error('Failed to parse JSON response:', text);
  }
});

When('I get leads by franchise id {int} and firestation id {int}', async function (this: CustomWorld, franchiseId: number, firestationId: number) {
  const url = `${config.LEADS_ENDPOINT}?franchise_id=${franchiseId}&firestation_id=${firestationId}`;
  this.response = await this.baseTest.apiClient.get(url);
  try {
    this.responseBody = await this.response.json();
  } catch (error) {
    const text = await this.response.text();
    console.error('Failed to parse JSON response:', text);
  }
});

When('I get lead by id {int}', async function (this: CustomWorld, id: number) {
  this.response = await this.baseTest.apiClient.get(`${config.LEADS_ENDPOINT}${id}/`);
  try {
    this.responseBody = await this.response.json();
  } catch (error) {
    const text = await this.response.text();
    console.error('Failed to parse JSON response:', text);
  }
});

When('I search leads by type {string}', async function (this: CustomWorld, type: string) {
  const url = `${config.LEADS_ENDPOINT}?type=${encodeURIComponent(type)}`;
  this.response = await this.baseTest.apiClient.get(url);
  try {
    this.responseBody = await this.response.json();
  } catch (error) {
    const text = await this.response.text();
    console.error('Failed to parse JSON response:', text);
  }
});

When('I assign technician {int} to lead {int}', async function (this: CustomWorld, technicianId: number, leadId: number) {
  const data = { technician_id: technicianId };
  this.response = await this.baseTest.apiClient.post(`${config.LEAD_TECHNICIAN_ENDPOINT}${leadId}/`, data);
  try {
    this.responseBody = await this.response.json();
  } catch (error) {
    const text = await this.response.text();
    console.error('Failed to parse JSON response:', text);
  }
});

When('I unassign technician from lead {int}', async function (this: CustomWorld, leadId: number) {
  this.response = await this.baseTest.apiClient.delete(`${config.LEADS_ENDPOINT}technician/${leadId}/`);
  try {
    this.responseBody = await this.response.json();
  } catch (error) {
    // DELETE may not return JSON
  }
});

When('I update lead with id {int}', async function (this: CustomWorld, id: number) {
  const leadData: Lead = {
    type: 'INSPECTION',
    scheduledDate: '2025-11-10',
    status: 'Scheduled',
    remarks: 'Rescheduled to Monday morning',
  };
  
  this.response = await this.baseTest.apiClient.put(`${config.LEADS_ENDPOINT}${id}/`, leadData);
  try {
    this.responseBody = await this.response.json();
  } catch (error) {
    const text = await this.response.text();
    console.error('Failed to parse JSON response:', text);
  }
});

Then('the lead response should contain data', async function (this: CustomWorld) {
  if (!this.responseBody) {
    throw new Error('No response body available');
  }
  
  const hasData = 
    this.responseBody.data ||
    this.responseBody.results ||
    this.responseBody.items ||
    this.responseBody.leads ||
    this.responseBody.lead ||
    this.responseBody.lead_id ||
    Array.isArray(this.responseBody);
  
  if (!hasData) {
    console.log('Response body:', JSON.stringify(this.responseBody, null, 2));
    throw new Error('Lead data not found in response');
  }
});
