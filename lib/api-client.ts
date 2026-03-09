/**
 * API Client for Laravel Backend
 * All API calls to Laravel backend go through this client
 */

const API_BASE_URL = process.env.NEXT_PUBLIC_LARAVEL_API_URL || 'http://localhost:8000/api';

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

class ApiClient {
  private baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;

    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      ...(options.headers as Record<string, string>),
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    try {
      const response = await fetch(`${this.baseUrl}${endpoint}`, {
        ...options,
        headers,
      });

      const data = await response.json();

      if (!response.ok) {
        return {
          success: false,
          error: data.message || data.error || 'Request failed',
        };
      }

      return {
        success: true,
        data: data.data || data,
        message: data.message,
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message || 'Network error',
      };
    }
  }

  // Authentication
  async requestAccessCode(email: string) {
    return this.request('/auth/access-code', {
      method: 'POST',
      body: JSON.stringify({ email }),
    });
  }

  async register(data: {
    email: string;
    name: string;
    password: string;
    accessCode: string;
  }) {
    return this.request<{ token: string; user: any }>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async login(email: string, password: string) {
    return this.request<{ token: string; user: any }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  }

  // Projects
  async getProjects(category?: string) {
    const endpoint = category ? `/projects?category=${category}` : '/projects';
    return this.request<any[]>('/projects', {
      method: 'GET',
    });
  }

  async getProject(id: string) {
    return this.request(`/projects/${id}`, {
      method: 'GET',
    });
  }

  async createProject(data: {
    title: string;
    description: string;
    category: string;
    price: number;
    specifications?: any;
    codeFilesUrl?: string;
    imagesUrls?: string[];
  }) {
    return this.request('/projects', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  // Upload
  async uploadFile(file: File, type: 'code' | 'image') {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('type', type);

    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;

    const response = await fetch(`${this.baseUrl}/upload`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/json',
      },
      body: formData,
    });

    const data = await response.json();

    if (!response.ok) {
      return {
        success: false,
        error: data.message || data.error || 'Upload failed',
      };
    }

    return {
      success: true,
      data: data.data || data,
    };
  }

  // Dashboard
  async getDashboard() {
    return this.request('/dashboard', {
      method: 'GET',
    });
  }

  // Membership
  async getMembershipPlans() {
    return this.request('/membership/plans', {
      method: 'GET',
    });
  }

  async subscribeToMembership(planId: string) {
    return this.request('/membership/subscribe', {
      method: 'POST',
      body: JSON.stringify({ planId }),
    });
  }

  // Purchase
  async purchaseProject(projectId: string) {
    return this.request('/purchase', {
      method: 'POST',
      body: JSON.stringify({ projectId }),
    });
  }
}

export const apiClient = new ApiClient(API_BASE_URL);
