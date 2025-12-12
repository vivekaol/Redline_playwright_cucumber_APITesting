export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  status: boolean;
  access_token?: string;
  message?: string;
}

export interface ApiResponse<T = any> {
  status: boolean;
  data?: T;
  message?: string;
}

export interface User {
  email: string;
  password: string;
  role_id: number;
  first_name: string;
  middle_name?: string;
  last_name: string;
  contact_phone: string;
  address: string;
  city: string;
  state: string;
  zip_code: string;
  corporate_id?: number;
  franchise_id?: number;
  firestation_id?: number;
  user_id?: number;
  active_status?: boolean;
}

export interface Corporate {
  franchise_name?: string;
  email: string;
  phone?: string;
  address: string;
  city: string;
  zip_code: string;
  state: string;
  country?: string;
  latitude?: string;
  longitude?: string;
  active_status?: boolean;
}

export interface Franchise {
  franchise_name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  zip_code: string;
  state: string;
  country: string;
  latitude?: string;
  longitude?: string;
  active_status?: boolean;
  franchise_id?: number;
}

export interface FireStation {
  franchise_id: number;
  fire_station_name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zip_code: string;
  country: string;
  latitude?: string;
  longitude?: string;
  active_status?: boolean;
  firestation_id?: number;
}

export interface MobileUnit {
  franchise_id: number;
  name: string;
  equipment_list: number[];
  mu_id?: number;
  corporate_id?: number;
  active_status?: boolean;
}

export interface Roster {
  firestation_id: number;
  franchise_id: number;
  first_name: string;
  middle_name?: string;
  last_name: string;
  email: string;
  phone: string;
  active_status?: boolean;
  roster_id?: number;
}

export interface Gear {
  gear_name: string;
  manufacturer_id: number;
  firestation_id: number;
  roster_id: number;
  serial_number: string;
  status: string;
  active_status?: boolean;
  gear_id?: number;
}

export interface GearType {
  gear_type: string;
  gear_type_id?: number;
}

export interface GearInspection {
  lead_id: number;
  mu_id: number;
  firestation_id: number;
  franchise_id: number;
  gear_id: number;
  roster_id: number;
  gear_size: string;
  inspection_date: string;
  inspection_status: string;
  hydro_test_result?: string;
  hydro_test_performed?: string;
  is_harness?: string;
  inspection_cost?: number;
  remarks?: string;
  load_number?: number;
  gear_status_id?: number;
  service_type_id?: number;
  tag_color?: string;
  finding_id?: number[];
  hydrotest_remarks?: string;
  specialisedcleaning_remarks?: string;
  inspection_images?: File;
  inspection_id?: number;
}

export interface Manufacturer {
  manufacturer_name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zip_code: string;
  country: string;
  active_status?: boolean;
  manufacturer_id?: number;
}

export interface Lead {
  type: string;
  scheduledDate?: string;
  status?: string;
  remarks?: string;
  franchise_id?: number;
  firestation_id?: number;
  lead_id?: number;
  technician_id?: number;
}

export interface Equipment {
  equipment_name: string;
  manufacturer_id: number;
  model?: string;
  serial_number: string;
  purchase_date?: string;
  warranty_expiry?: string;
  firestation_id: number;
  roster_id: number;
  status?: string;
  active_status?: boolean;
  equipment_id?: number;
}

export interface Role {
  role: string;
  permission_ids?: number[];
  role_id?: number;
}

export interface Permission {
  permission_id?: number;
  permission_name?: string;
}

export interface ServiceType {
  service_type_id?: number;
  service_type_name?: string;
}

export interface Analytics {
  [key: string]: any;
}

