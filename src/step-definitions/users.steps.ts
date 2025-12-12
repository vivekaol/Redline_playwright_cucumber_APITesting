import { When, Then } from '@cucumber/cucumber';
import { CustomWorld } from './common.steps';
import { config } from '../config/config';
import { User } from '../types/api.types';

When('I get all users', async function (this: CustomWorld) {
  this.response = await this.baseTest.apiClient.get(config.USERS_ENDPOINT);
  try {
    this.responseBody = await this.response.json();
  } catch (error) {
    const text = await this.response.text();
    console.error('Failed to parse JSON response:', text);
    throw new Error(`Failed to parse response as JSON: ${error}. Response: ${text.substring(0, 200)}`);
  }
});

When('I get user by id {int}', async function (this: CustomWorld, id: number) {
  this.response = await this.baseTest.apiClient.get(`${config.USERS_ENDPOINT}${id}`);
  try {
    this.responseBody = await this.response.json();
  } catch (error) {
    const text = await this.response.text();
    console.error('Failed to parse JSON response:', text);
    throw new Error(`Failed to parse response as JSON: ${error}. Response: ${text.substring(0, 200)}`);
  }
});

When('I search users by email {string}', async function (this: CustomWorld, email: string) {
  this.response = await this.baseTest.apiClient.get(config.USERS_ENDPOINT, { email });
  try {
    this.responseBody = await this.response.json();
  } catch (error) {
    const text = await this.response.text();
    console.error('Failed to parse JSON response:', text);
    throw new Error(`Failed to parse response as JSON: ${error}. Response: ${text.substring(0, 200)}`);
  }
});

When('I create a new user with the following details:', async function (
  this: CustomWorld,
  dataTable: any
) {
  const userData: User = dataTable.hashes()[0];
  this.response = await this.baseTest.apiClient.post(config.USERS_ENDPOINT, userData);
  try {
    this.responseBody = await this.response.json();
  } catch (error) {
    const text = await this.response.text();
    console.error('Failed to parse JSON response:', text);
    throw new Error(`Failed to parse response as JSON: ${error}. Response: ${text.substring(0, 200)}`);
  }
});

When('I update user with id {int}', async function (this: CustomWorld, id: number) {
  const updateData = {
    franchise_name: 'testing Users',
    email: 'sample@email.com',
    phone: '+1234567890',
    address: '123 Main Street',
    city: 'Sample City',
    zip_code: '12345',
    state: 'Sample State',
    country: 'Sample Country',
    latitude: '40.7128',
    longitude: '-74.0060',
    active_status: true,
  };
  this.response = await this.baseTest.apiClient.put(`${config.USERS_ENDPOINT}${id}/`, updateData);
  try {
    this.responseBody = await this.response.json();
  } catch (error) {
    const text = await this.response.text();
    console.error('Failed to parse JSON response:', text);
    throw new Error(`Failed to parse response as JSON: ${error}. Response: ${text.substring(0, 200)}`);
  }
});

When('I delete user with id {int}', async function (this: CustomWorld, id: number) {
  this.response = await this.baseTest.apiClient.delete(`${config.USERS_ENDPOINT}${id}/`);
  try {
    this.responseBody = await this.response.json();
  } catch (error) {
    const text = await this.response.text();
    console.error('Failed to parse JSON response:', text);
    throw new Error(`Failed to parse response as JSON: ${error}. Response: ${text.substring(0, 200)}`);
  }
});

When('I register a corporate user with the following details:', async function (
  this: CustomWorld,
  dataTable: any
) {
  const userData: User = dataTable.hashes()[0];
  this.response = await this.baseTest.apiClient.post(config.REGISTER_ENDPOINT, userData);
  try {
    this.responseBody = await this.response.json();
  } catch (error) {
    const text = await this.response.text();
    console.error('Failed to parse JSON response:', text);
    throw new Error(`Failed to parse response as JSON: ${error}. Response: ${text.substring(0, 200)}`);
  }
});

When('I register a franchise user with the following details:', async function (
  this: CustomWorld,
  dataTable: any
) {
  const userData: User = dataTable.hashes()[0];
  this.response = await this.baseTest.apiClient.post('/api/register/', userData);
  try {
    this.responseBody = await this.response.json();
  } catch (error) {
    const text = await this.response.text();
    console.error('Failed to parse JSON response:', text);
    throw new Error(`Failed to parse response as JSON: ${error}. Response: ${text.substring(0, 200)}`);
  }
});

When('I register a firestation user with the following details:', async function (
  this: CustomWorld,
  dataTable: any
) {
  const userData: User = dataTable.hashes()[0];
  this.response = await this.baseTest.apiClient.post('/api/register/', userData);
  try {
    this.responseBody = await this.response.json();
  } catch (error) {
    const text = await this.response.text();
    console.error('Failed to parse JSON response:', text);
    throw new Error(`Failed to parse response as JSON: ${error}. Response: ${text.substring(0, 200)}`);
  }
});

When('I register a technician user with the following details:', async function (
  this: CustomWorld,
  dataTable: any
) {
  const userData: User = dataTable.hashes()[0];
  this.response = await this.baseTest.apiClient.post('/api/register/', userData);
  try {
    this.responseBody = await this.response.json();
  } catch (error) {
    const text = await this.response.text();
    console.error('Failed to parse JSON response:', text);
    throw new Error(`Failed to parse response as JSON: ${error}. Response: ${text.substring(0, 200)}`);
  }
});

Then('the user response should contain data', async function (this: CustomWorld) {
  // More flexible validation - check for various response structures
  if (!this.responseBody) {
    throw new Error('User data not found in response. Response body is empty.');
  }
  
  // Check if it's an array
  if (Array.isArray(this.responseBody)) {
    return; // Valid - it's an array of users
  }
  
  // Check if it has a users property (plural - for arrays)
  if (this.responseBody.users && Array.isArray(this.responseBody.users)) {
    return; // Valid - users array in response
  }
  
  // Check if it has a user property (singular - for single user)
  if (this.responseBody.user && typeof this.responseBody.user === 'object') {
    return; // Valid - single user object in response
  }
  
  // Check if it has a data property
  if (this.responseBody.data) {
    return; // Valid - data is in data property
  }
  
  // Check if it has results property (common in paginated responses)
  if (this.responseBody.results) {
    return; // Valid - data is in results property
  }
  
  // Check if it has items property
  if (this.responseBody.items) {
    return; // Valid - data is in items property
  }
  
  // Check if it's a single user object (has user properties)
  if (this.responseBody.id || this.responseBody.email || this.responseBody.first_name || this.responseBody.user_id) {
    return; // Valid - it's a single user object
  }
  
  // If none of the above, log the actual structure for debugging
  console.log('Response structure:', JSON.stringify(this.responseBody, null, 2));
  throw new Error(`User data not found in response. Response structure: ${JSON.stringify(this.responseBody).substring(0, 200)}`);
});

Then('the user registration should be successful', async function (this: CustomWorld) {
  if (!this.responseBody) {
    throw new Error('No response body available');
  }
  // Check for various success indicators
  const isSuccess = 
    this.responseBody.status === true ||
    this.responseBody.user_id ||
    this.responseBody.user?.user_id ||
    this.responseBody.data?.user_id ||
    (this.responseBody.message && this.responseBody.message.toLowerCase().includes('success'));
  
  if (!isSuccess) {
    console.log('Registration response:', JSON.stringify(this.responseBody, null, 2));
    throw new Error(`User registration may have failed: ${JSON.stringify(this.responseBody)}`);
  }
});

// Generate random number for unique user creation
function generateRandomNumber(): number {
  return Math.floor(Math.random() * 1000000);
}

When('I create a new user with random email', async function (this: CustomWorld) {
  const randomNum = generateRandomNumber();
  const userData: User = {
    email: `Demo_${randomNum}@example.com`,
    password: 'StrongPassword123!',
    role_id: 2,
    first_name: `Demo_${randomNum}`,
    middle_name: 'A.',
    last_name: 'User',
    contact_phone: '+1-555-987-6543',
    address: '456 Elm Street',
    city: 'Gotham',
    state: 'StateName',
    zip_code: '54321',
    corporate_id: 1,
    franchise_id: 1,
    firestation_id: 10,
  };
  
  // Use register endpoint for user creation
  this.response = await this.baseTest.apiClient.post(config.REGISTER_ENDPOINT, userData);
  try {
    this.responseBody = await this.response.json();
    // Store the created user ID and email for cleanup
    if (this.responseBody.user_id) {
      this.createdUserId = this.responseBody.user_id;
      this.createdUserEmail = userData.email;
    } else if (this.responseBody.user && this.responseBody.user.user_id) {
      this.createdUserId = this.responseBody.user.user_id;
      this.createdUserEmail = userData.email;
    } else if (this.responseBody.data && this.responseBody.data.user_id) {
      this.createdUserId = this.responseBody.data.user_id;
      this.createdUserEmail = userData.email;
    }
    console.log(`Created user with ID: ${this.createdUserId}, Email: ${this.createdUserEmail}`);
  } catch (error) {
    const text = await this.response.text();
    console.error('Failed to parse JSON response:', text);
    throw new Error(`Failed to parse response as JSON: ${error}. Response: ${text.substring(0, 200)}`);
  }
});

When('I delete the created user', async function (this: CustomWorld) {
  if (!this.createdUserId) {
    throw new Error('No user ID available. Make sure to create a user first.');
  }
  
  this.response = await this.baseTest.apiClient.delete(`${config.USERS_ENDPOINT}${this.createdUserId}/`);
  try {
    this.responseBody = await this.response.json();
    console.log(`Deleted user with ID: ${this.createdUserId}`);
    this.createdUserId = null; // Clear the ID after deletion
    this.createdUserEmail = null;
  } catch (error) {
    const text = await this.response.text();
    console.error('Failed to parse JSON response:', text);
    throw new Error(`Failed to parse response as JSON: ${error}. Response: ${text.substring(0, 200)}`);
  }
});

When('I update the created user', async function (this: CustomWorld) {
  if (!this.createdUserId) {
    throw new Error('No user ID available. Make sure to create a user first.');
  }
  
  const randomNum = generateRandomNumber();
  const updateData = {
    first_name: `Demo_Updated_${randomNum}`,
    middle_name: 'B.',
    last_name: 'UpdatedUser',
    email: `Demo_Updated_${randomNum}@example.com`,
    contact_phone: '+1-555-999-8888',
    address: '789 Updated Street',
    city: 'Updated City',
    zip_code: '99999',
    state: 'Updated State',
  };
  
  this.response = await this.baseTest.apiClient.put(`${config.USERS_ENDPOINT}${this.createdUserId}/`, updateData);
  try {
    this.responseBody = await this.response.json();
    console.log(`Updated user with ID: ${this.createdUserId}`);
  } catch (error) {
    const text = await this.response.text();
    console.error('Failed to parse JSON response:', text);
    throw new Error(`Failed to parse response as JSON: ${error}. Response: ${text.substring(0, 200)}`);
  }
});

When('I register a franchise user with random email', async function (this: CustomWorld) {
  const randomNum = generateRandomNumber();
  const userData: User = {
    email: `Demo_Franchise_${randomNum}@maildrop.cc`,
    password: 'Admin@12',
    role_id: 1,
    first_name: `Demo_Franchise_${randomNum}`,
    middle_name: 'A.',
    last_name: 'User',
    contact_phone: '+1-555-987-6543',
    address: '456 Elm Street',
    city: 'Gotham',
    state: 'StateName',
    zip_code: '54321',
    corporate_id: 1,
    franchise_id: 1,
  };
  
  this.response = await this.baseTest.apiClient.post('/api/register/', userData);
  try {
    this.responseBody = await this.response.json();
    // Store the created user ID and email for cleanup
    if (this.responseBody.user_id) {
      this.createdUserId = this.responseBody.user_id;
      this.createdUserEmail = userData.email;
    } else if (this.responseBody.user && this.responseBody.user.user_id) {
      this.createdUserId = this.responseBody.user.user_id;
      this.createdUserEmail = userData.email;
    } else if (this.responseBody.data && this.responseBody.data.user_id) {
      this.createdUserId = this.responseBody.data.user_id;
      this.createdUserEmail = userData.email;
    }
    console.log(`Created franchise user with ID: ${this.createdUserId}, Email: ${this.createdUserEmail}`);
  } catch (error) {
    const text = await this.response.text();
    console.error('Failed to parse JSON response:', text);
    throw new Error(`Failed to parse response as JSON: ${error}. Response: ${text.substring(0, 200)}`);
  }
});

