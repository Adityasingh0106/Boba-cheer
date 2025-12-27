import axios, { AxiosError } from 'axios';
import toast from 'react-hot-toast';

// Django backend runs on port 8000 (can be overridden by NEXT_PUBLIC_API_URL env var)
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api/v1';

// Create axios instance
export const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000,
});

// Request interceptor - add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('accessToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor - handle errors
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error: AxiosError<any>) => {
    const message = error.response?.data?.message || error.message || 'Something went wrong';

    // Don't show toast for certain errors (handled by component)
    if (error.config?.headers?.['X-Skip-Toast']) {
      return Promise.reject(error);
    }

    // Show error toast
    toast.error(message);

    // Handle 401 - Unauthorized
    if (error.response?.status === 401) {
      localStorage.removeItem('accessToken');
      localStorage.removeItem('refreshToken');
      if (typeof window !== 'undefined') {
        window.location.href = '/customer/login';
      }
    }

    return Promise.reject(error);
  }
);

// API Types
export interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data?: T;
  error?: string;
}

// Auth APIs
export const authApi = {
  register: (data: { phone_number: string; password?: string }) =>
    api.post<ApiResponse>('/auth/register/', data),

  login: (data: { phone_number: string; password: string }) =>
    api.post<ApiResponse>('/auth/login/', data),

  loginStoreAdmin: (data: { username: string; password: string }) =>
    api.post<ApiResponse>('/auth/admin/login/', data),

  getProfile: () => api.get<ApiResponse>('/auth/profile/'),
};

// Outlet APIs
export const outletApi = {
  getAll: () => api.get<ApiResponse>('/outlets/'),
  getById: (id: string) => api.get<ApiResponse>(`/outlets/${id}/`),
};

// Product APIs
export const productApi = {
  getAll: (params?: { outletId?: string; category?: string }) => {
    // Convert outletId to match Django backend format
    const djangoParams: any = {};
    if (params?.outletId) djangoParams.outletId = params.outletId;
    if (params?.category) djangoParams.category = params.category;
    return api.get<ApiResponse>('/products/', { params: djangoParams });
  },

  getById: (id: string) => api.get<ApiResponse>(`/products/${id}/`),

  toggleStock: (productId: string, data: { outletId: string; isOutOfStock: boolean }) =>
    api.patch<ApiResponse>(`/products/${productId}/stock/`, {
      outletId: data.outletId,
      isOutOfStock: data.isOutOfStock,
    }),
};

// Order APIs
export const orderApi = {
  create: (data: any) => api.post<ApiResponse>('/orders/', data),

  getAll: (params?: { outletId?: string; status?: string }) =>
    api.get<ApiResponse>('/orders/', { params }),

  getById: (id: string) => api.get<ApiResponse>(`/orders/${id}/`),

  updateStatus: (id: string, status: string) =>
    api.patch<ApiResponse>(`/orders/${id}/status/`, { status }),
};

// Admin APIs
export const adminApi = {
  // Store Admins - Django REST Framework requires trailing slashes
  getStoreAdmins: () => api.get<ApiResponse>('/admin/store-admins/'),
  createStoreAdmin: (data: any) => api.post<ApiResponse>('/admin/store-admins/', data),
  updateStoreAdmin: (id: string, data: any) =>
    api.patch<ApiResponse>(`/admin/store-admins/${id}/`, data),
  deleteStoreAdmin: (id: string) => api.delete<ApiResponse>(`/admin/store-admins/${id}/`),

  // Users - Django REST Framework requires trailing slashes
  getUsers: (params?: { page?: number; limit?: number; search?: string }) =>
    api.get<ApiResponse>('/admin/users/', { params }),
  toggleUserBlock: (userId: string, isBlocked: boolean) =>
    api.patch<ApiResponse>(`/admin/users/${userId}/block/`, { is_blocked: isBlocked }),
};

// Payment APIs
export const paymentApi = {
  createOrder: (data: { orderId: string; amount: number }) =>
    api.post<ApiResponse>('/payments/create-order/', data),

  mockSuccess: (orderId: string) =>
    api.post<ApiResponse>('/payments/mock-success/', { orderId }),
};

export default api;







