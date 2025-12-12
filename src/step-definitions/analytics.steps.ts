import { When, Then } from '@cucumber/cucumber';
import { CustomWorld } from './common.steps';
import { config } from '../config/config';

When('I get inspection analytics for lead id {int}', async function (this: CustomWorld, leadId: number) {
  this.response = await this.baseTest.apiClient.get(`${config.INSPECTION_ANALYTICS_ENDPOINT}${leadId}/`);
  try {
    this.responseBody = await this.response.json();
  } catch (error) {
    const text = await this.response.text();
    console.error('Failed to parse JSON response:', text);
  }
});

When('I get dashboard analytics for franchise id {int} and firestation id {int}', async function (this: CustomWorld, franchiseId: number, firestationId: number) {
  const url = `${config.DASHBOARD_ANALYTICS_ENDPOINT}?franchise_id=${franchiseId}&firestation_id=${firestationId}`;
  this.response = await this.baseTest.apiClient.get(url);
  try {
    this.responseBody = await this.response.json();
  } catch (error) {
    const text = await this.response.text();
    console.error('Failed to parse JSON response:', text);
  }
});

When('I get corporate drilldown analytics', async function (this: CustomWorld) {
  this.response = await this.baseTest.apiClient.get(config.CORPORATE_DRILLDOWN_ANALYTICS_ENDPOINT);
  try {
    this.responseBody = await this.response.json();
  } catch (error) {
    const text = await this.response.text();
    console.error('Failed to parse JSON response:', text);
  }
});

When('I get franchise drilldown analytics for franchise id {int}', async function (this: CustomWorld, franchiseId: number) {
  this.response = await this.baseTest.apiClient.get(`${config.FRANCHISE_DRILLDOWN_ANALYTICS_ENDPOINT}${franchiseId}/`);
  try {
    this.responseBody = await this.response.json();
  } catch (error) {
    const text = await this.response.text();
    console.error('Failed to parse JSON response:', text);
  }
});

When('I get firestation drilldown analytics for franchise id {int}', async function (this: CustomWorld, franchiseId: number) {
  const url = `${config.FIRESTATION_DRILLDOWN_ANALYTICS_ENDPOINT}${franchiseId}/?page=1`;
  this.response = await this.baseTest.apiClient.get(url);
  try {
    this.responseBody = await this.response.json();
  } catch (error) {
    const text = await this.response.text();
    console.error('Failed to parse JSON response:', text);
  }
});

When('I get firestation analytics for firestation id {int}', async function (this: CustomWorld, firestationId: number) {
  this.response = await this.baseTest.apiClient.get(`${config.FIRESTATION_ANALYTICS_ENDPOINT}${firestationId}/`);
  try {
    this.responseBody = await this.response.json();
  } catch (error) {
    const text = await this.response.text();
    console.error('Failed to parse JSON response:', text);
  }
});

When('I get roster analytics for roster id {int}', async function (this: CustomWorld, rosterId: number) {
  this.response = await this.baseTest.apiClient.get(`${config.ROSTER_ANALYTICS_ENDPOINT}${rosterId}/`);
  try {
    this.responseBody = await this.response.json();
  } catch (error) {
    const text = await this.response.text();
    console.error('Failed to parse JSON response:', text);
  }
});

When('I get PPE inspection report for lead id {int}', async function (this: CustomWorld, leadId: number) {
  this.response = await this.baseTest.apiClient.get(`${config.PPE_INSPECTION_ENDPOINT}${leadId}/`);
  try {
    this.responseBody = await this.response.json();
  } catch (error) {
    const text = await this.response.text();
    console.error('Failed to parse JSON response:', text);
  }
});

Then('the analytics response should contain data', async function (this: CustomWorld) {
  if (!this.responseBody) {
    throw new Error('No response body available');
  }
  
  const hasData = 
    this.responseBody.data ||
    this.responseBody.results ||
    this.responseBody.items ||
    Object.keys(this.responseBody).length > 0 ||
    Array.isArray(this.responseBody);
  
  if (!hasData) {
    console.log('Response body:', JSON.stringify(this.responseBody, null, 2));
    throw new Error('Analytics data not found in response');
  }
});
