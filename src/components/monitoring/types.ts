// src/components/monitoring/types.ts
export type SubscriptionStatus = "running" | "expired" | "suspended";

export interface Unit {
  value: string;        // IMEI
  label: string;        // Device name
  uuid: string;
  billing_status: string;
  subscription_status: SubscriptionStatus;
}

export interface DeviceData {
  device_state: string;
  data_connected_satelites: string;
  local_system_datestamp: string;
  local_system_timestamp: string;
  ignition_state: string;
  motion_state: string;
  speed_log: string;
  data_device_imei: string;
  driver_id: string;
  data_latitude: string;
  data_longitude: string;
  geocoded_location: string;
  signal_strength: string;
  state_duration: string;
  fuel_level: string;
  mileage: string;
}