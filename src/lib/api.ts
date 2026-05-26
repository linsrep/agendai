// API client para Base44
const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'https://superagent-e2c9ea93.base44.app/functions';

async function request<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${BASE_URL}/${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
    ...options,
  });
  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: 'Unknown error' }));
    throw new Error(error.error || 'Request failed');
  }
  return response.json();
}

export const api = {
  tenants: {
    list: () => request<any[]>('listTenants'),
    get: (id: string) => request<any>('getTenant', { method: 'POST', body: JSON.stringify({ id }) }),
    create: (data: any) => request<any>('createTenant', { method: 'POST', body: JSON.stringify(data) }),
    update: (id: string, data: any) => request<any>('updateTenant', { method: 'POST', body: JSON.stringify({ id, ...data }) }),
    approve: (id: string, planType: string) => request<any>('approveTenant', { method: 'POST', body: JSON.stringify({ id, planType }) }),
  },
  bookings: {
    list: (filters?: any) => request<any[]>('listBookings', { method: 'POST', body: JSON.stringify(filters || {}) }),
    create: (data: any) => request<any>('createBooking', { method: 'POST', body: JSON.stringify(data) }),
    update: (id: string, data: any) => request<any>('updateBooking', { method: 'POST', body: JSON.stringify({ id, ...data }) }),
    getSlots: (data: any) => request<any>('getAvailableSlots', { method: 'POST', body: JSON.stringify(data) }),
  },
};
