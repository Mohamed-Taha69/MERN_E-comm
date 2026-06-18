import apiClient from '../api/client';

export interface UserAuthResponse {
  success: boolean;
  data?: {
    _id: string;
    name: string;
    email: string;
    isAdmin: boolean;
    token: string;
  };
  message?: string;
}

export const authService = {
  login: async (email: string, password: string): Promise<UserAuthResponse> => {
    try {
      const response = await apiClient.post<UserAuthResponse>('/users/login', { email, password });
      if (response.data.success && response.data.data) {
        localStorage.setItem('userInfo', JSON.stringify(response.data.data));
      }
      return response.data;
    } catch (error: any) {
      return {
        success: false,
        message: error.response?.data?.message || 'Login failed',
      };
    }
  },

  register: async (name: string, email: string, password: string): Promise<UserAuthResponse> => {
    try {
      const response = await apiClient.post<UserAuthResponse>('/users/register', { name, email, password });
      if (response.data.success && response.data.data) {
        localStorage.setItem('userInfo', JSON.stringify(response.data.data));
      }
      return response.data;
    } catch (error: any) {
      return {
        success: false,
        message: error.response?.data?.message || 'Registration failed',
      };
    }
  },

  logout: (): void => {
    localStorage.removeItem('userInfo');
  },

  getCurrentUser: () => {
    const userInfo = localStorage.getItem('userInfo');
    return userInfo ? JSON.parse(userInfo) : null;
  }
};
export default authService;
