import * as dotenv from 'dotenv';

dotenv.config();

export const config = {
  BASE_URL: process.env.BASE_URL || 'http://34.228.36.8',
  LOGIN_ENDPOINT: '/api/login/',
  CORPORATES_ENDPOINT: '/api/corporates/',
  USERS_ENDPOINT: '/api/users/',
  USER_ENDPOINT: '/api/user/',
  REGISTER_ENDPOINT: '/api/register/',
  FRANCHISE_ENDPOINT: '/api/franchise/',
  FIRESTATION_ENDPOINT: '/api/firestation/',
  MEU_ENDPOINT: '/api/mobileunit/',
  ROSTER_ENDPOINT: '/api/roster/',
  GEAR_ENDPOINT: '/api/gear/',
  GEAR_TYPES_ENDPOINT: '/api/gear-types/',
  GEAR_INSPECTION_ENDPOINT: '/api/gear-inspections/',
  SCAN_GEAR_ENDPOINT: '/api/scan-gear/',
  SEARCH_GEAR_ENDPOINT: '/api/search-gear/',
  GEAR_FINDINGS_ENDPOINT: '/api/gear-findings/',
  GEAR_STATUS_ENDPOINT: '/api/gear-status/',
  MANUFACTURER_ENDPOINT: '/api/manufacturer/',
  LEADS_ENDPOINT: '/api/leads/',
  LEAD_TECHNICIAN_ENDPOINT: '/api/lead/technician/',
  EQUIPMENT_ENDPOINT: '/api/equipment/',
  ROLES_ENDPOINT: '/api/roles/',
  PERMISSIONS_ENDPOINT: '/api/permissions/',
  SERVICE_TYPES_ENDPOINT: '/api/service-types/',
  PPE_INSPECTION_ENDPOINT: '/api/ppe-inspection/',
  FIREFIGHTER_INSPECTION_INFO_ENDPOINT: '/api/firefighter-inspection-information/',
  INSPECTION_ANALYTICS_ENDPOINT: '/api/inspection-analytics/',
  DASHBOARD_ANALYTICS_ENDPOINT: '/api/dashboard-analytics/',
  CORPORATE_DRILLDOWN_ANALYTICS_ENDPOINT: '/api/corporate-drilldown-analytics/',
  FRANCHISE_DRILLDOWN_ANALYTICS_ENDPOINT: '/api/franchise-drilldown-list-analytics/',
  FIRESTATION_DRILLDOWN_ANALYTICS_ENDPOINT: '/api/firestation-drilldown-list-analytics/',
  FIRESTATION_ANALYTICS_ENDPOINT: '/api/firestation-analytics/',
  ROSTER_ANALYTICS_ENDPOINT: '/api/roster-analytics/',
  CORPORATE_USERNAME: process.env.CORPORATE_USERNAME || 'steve@maildrop.cc',
  FRANCHISE_USERNAME: process.env.FRANCHISE_USERNAME || 'siqbal@maildrop.cc',
  PASSWORD: process.env.PASSWORD || 'Admin@12',
  TIMEOUT: 2000, // 2 seconds
};

