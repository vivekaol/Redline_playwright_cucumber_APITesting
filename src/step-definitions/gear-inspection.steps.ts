import { When, Then } from '@cucumber/cucumber';
import { CustomWorld } from './common.steps';
import { config } from '../config/config';

When('I get gear inspection by id {int}', async function (this: CustomWorld, id: number) {
  this.response = await this.baseTest.apiClient.get(`${config.GEAR_INSPECTION_ENDPOINT}${id}/`);
  try {
    this.responseBody = await this.response.json();
  } catch (error) {
    const text = await this.response.text();
    console.error('Failed to parse JSON response:', text);
  }
});

When('I get gear inspections by lead id {int}', async function (this: CustomWorld, leadId: number) {
  this.response = await this.baseTest.apiClient.get(`${config.GEAR_INSPECTION_ENDPOINT}lead/${leadId}`);
  try {
    this.responseBody = await this.response.json();
  } catch (error) {
    const text = await this.response.text();
    console.error('Failed to parse JSON response:', text);
  }
});

When('I get gear inspections by lead id {int} and load id {int}', async function (this: CustomWorld, leadId: number, loadId: number) {
  const url = `${config.GEAR_INSPECTION_ENDPOINT}loadwise/?leadId=${leadId}&loadId=${loadId}`;
  this.response = await this.baseTest.apiClient.get(url);
  try {
    this.responseBody = await this.response.json();
  } catch (error) {
    const text = await this.response.text();
    console.error('Failed to parse JSON response:', text);
  }
});

When('I get gear inspections by rosters for lead id {int}', async function (this: CustomWorld, leadId: number) {
  this.response = await this.baseTest.apiClient.get(`${config.GEAR_INSPECTION_ENDPOINT}rosters/${leadId}/`);
  try {
    this.responseBody = await this.response.json();
  } catch (error) {
    const text = await this.response.text();
    console.error('Failed to parse JSON response:', text);
  }
});

When('I get firefighter inspection information for lead id {int} and roster id {int}', async function (this: CustomWorld, leadId: number, rosterId: number) {
  const url = `${config.FIREFIGHTER_INSPECTION_INFO_ENDPOINT}?lead_id=${leadId}&roster_id=${rosterId}`;
  this.response = await this.baseTest.apiClient.get(url);
  try {
    this.responseBody = await this.response.json();
  } catch (error) {
    const text = await this.response.text();
    console.error('Failed to parse JSON response:', text);
  }
});

When('I get firefighter view inspection for lead id {int} and inspection id {int}', async function (this: CustomWorld, leadId: number, inspectionId: number) {
  const url = `${config.GEAR_INSPECTION_ENDPOINT}firefighter-view/?leadId=${leadId}&inspectionId=${inspectionId}`;
  this.response = await this.baseTest.apiClient.get(url);
  try {
    this.responseBody = await this.response.json();
  } catch (error) {
    const text = await this.response.text();
    console.error('Failed to parse JSON response:', text);
  }
});

// Note: Creating gear inspection with multipart/form-data is complex and may require file handling
// This is a simplified version - you may need to enhance it based on actual API requirements
When('I create a gear inspection with lead id {int}', async function (this: CustomWorld, leadId: number) {
  // Simplified inspection data - actual implementation may need multipart form data
  const inspectionData = {
    lead_id: leadId,
    mu_id: 1,
    firestation_id: 27,
    franchise_id: 1,
    gear_id: 40,
    roster_id: 34,
    gear_size: 'S',
    inspection_date: '2025-11-10',
    inspection_status: 'PRE-INSPECTION',
    hydro_test_result: 'PASS',
    hydro_test_performed: 'NO',
    is_harness: 'YES',
    inspection_cost: 0,
    remarks: 'Inspection started',
    load_number: 1,
    gear_status_id: 5,
    service_type_id: 2,
    tag_color: 'Yellow',
    finding_id: [1, 2],
    hydrotest_remarks: 'Hydro test done successfully',
    specialisedcleaning_remarks: 'Specialised cleaning completed',
  };
  
  this.response = await this.baseTest.apiClient.post(config.GEAR_INSPECTION_ENDPOINT, inspectionData);
  try {
    this.responseBody = await this.response.json();
  } catch (error) {
    const text = await this.response.text();
    console.error('Failed to parse JSON response:', text);
  }
});

Then('the gear inspection response should contain data', async function (this: CustomWorld) {
  if (!this.responseBody) {
    throw new Error('No response body available');
  }
  
  const hasData = 
    this.responseBody.data ||
    this.responseBody.results ||
    this.responseBody.items ||
    this.responseBody.inspections ||
    this.responseBody.inspection ||
    this.responseBody.inspection_id ||
    Array.isArray(this.responseBody);
  
  if (!hasData) {
    console.log('Response body:', JSON.stringify(this.responseBody, null, 2));
    throw new Error('Gear inspection data not found in response');
  }
});
