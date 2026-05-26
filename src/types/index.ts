export type PlanType = 'subscriber' | 'custom' | 'trial' | 'blocked';
export type PlanStatus = 'active' | 'pending' | 'suspended' | 'cancelled';
export type BookingStatus = 'pending' | 'confirmed' | 'cancelled' | 'completed' | 'no_show';
export type StaffRole = 'owner' | 'manager' | 'professional';

export interface Tenant {
  id: string;
  name: string;
  slug: string;
  custom_domain?: string;
  plan_type: PlanType;
  plan_status: PlanStatus;
  google_calendar_key?: string;
  google_email_key?: string;
  logo_url?: string;
  primary_color?: string;
  secondary_color?: string;
  font_family?: string;
  owner_email: string;
  owner_name: string;
  payment_reference?: string;
  payment_date?: string;
  next_billing_date?: string;
  notes?: string;
  approved_by_admin?: boolean;
  approved_at?: string;
  created_date?: string;
}

export interface Company {
  id: string;
  tenant_id: string;
  name: string;
  slug: string;
  description?: string;
  logo_url?: string;
  banner_url?: string;
  primary_color?: string;
  secondary_color?: string;
  phone?: string;
  email?: string;
  address?: string;
  city?: string;
  timezone?: string;
  working_hours_start?: string;
  working_hours_end?: string;
  working_days?: string[];
  is_active?: boolean;
}

export interface Service {
  id: string;
  company_id: string;
  tenant_id: string;
  name: string;
  description?: string;
  duration_minutes: number;
  price: number;
  currency?: string;
  category?: string;
  color?: string;
  is_active?: boolean;
  image_url?: string;
  buffer_minutes?: number;
  max_advance_days?: number;
  min_advance_hours?: number;
}

export interface Booking {
  id: string;
  tenant_id: string;
  company_id: string;
  service_id: string;
  service_name: string;
  client_name: string;
  client_email: string;
  client_phone?: string;
  booking_date: string;
  booking_time: string;
  end_time?: string;
  duration_minutes?: number;
  price?: number;
  status: BookingStatus;
  notes?: string;
  google_event_id?: string;
  confirmation_token?: string;
  cancelled_at?: string;
  cancellation_reason?: string;
  created_date?: string;
}

export interface Staff {
  id: string;
  tenant_id: string;
  company_id: string;
  name: string;
  email: string;
  phone?: string;
  role: StaffRole;
  avatar_url?: string;
  services?: string[];
  working_hours_start?: string;
  working_hours_end?: string;
  working_days?: string[];
  is_active?: boolean;
  google_calendar_id?: string;
}

export interface Plan {
  id: string;
  name: string;
  type: 'subscriber' | 'custom';
  price_monthly: number;
  max_companies: number;
  max_bookings_per_month: number;
  max_services: number;
  white_label: boolean;
  custom_domain: boolean;
  remove_branding: boolean;
  features?: string[];
  is_active: boolean;
  description?: string;
}
