import axios, { AxiosInstance, AxiosRequestConfig } from 'axios';

import { API_CONFIG } from '@/lib/config';
import { ApiResponse } from '@/types';

// Replace the hardcoded URL with the config value
const API_BASE_URL = API_CONFIG.BASE_URL;

// Create axios instance
const axiosInstance: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// API client wrapper
export const apiClient = {
  async get<T>(
    endpoint: string,
    config?: AxiosRequestConfig
  ): Promise<ApiResponse<T>> {
    const response = await axiosInstance.get<ApiResponse<T>>(endpoint, config);
    return response.data;
  },

  async post<T>(
    endpoint: string,
    data?: unknown,
    config?: AxiosRequestConfig
  ): Promise<ApiResponse<T>> {
    const response = await axiosInstance.post<ApiResponse<T>>(
      endpoint,
      data,
      config
    );
    return response.data;
  },

  async put<T>(
    endpoint: string,
    data?: unknown,
    config?: AxiosRequestConfig
  ): Promise<ApiResponse<T>> {
    const response = await axiosInstance.put<ApiResponse<T>>(
      endpoint,
      data,
      config
    );
    return response.data;
  },

  async delete<T>(
    endpoint: string,
    config?: AxiosRequestConfig
  ): Promise<ApiResponse<T>> {
    const response = await axiosInstance.delete<ApiResponse<T>>(
      endpoint,
      config
    );
    return response.data;
  },
};
