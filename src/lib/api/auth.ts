import { apiClient } from "./client"

export interface LoginCredentials {
  email: string
  password: string
}

export interface RegisterData {
  name: string
  email: string
  password: string
  password_confirmation: string
}

export interface AuthResponse {
  user: {
    id: number
    name: string
    email: string
    email_verified_at: string | null
    created_at: string
    updated_at: string
  }
  access_token: string
  expires_in: number
}

export interface User {
  id: number
  name: string
  email: string
  email_verified_at: string | null
  created_at: string
  updated_at: string
}

export const authApi = {
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    const response = await apiClient.post<AuthResponse>("/login", credentials)
    
    // Store access_token after successful login
    if (response.access_token) {
      apiClient.setToken(response.access_token)
    }
    
    return response
  },

  register: async (data: RegisterData): Promise<AuthResponse> => {
    const response = await apiClient.post<AuthResponse>("/register", data)
    
    // Store access_token after successful registration
    if (response.access_token) {
      apiClient.setToken(response.access_token)
    }
    
    return response
  },

  logout: async (): Promise<void> => {
    try {
      await apiClient.post("/logout")
    } finally {
      // Clear access_token regardless of API response
      apiClient.clearToken()
    }
  },

  getProfile: async (): Promise<User> => {
    return apiClient.get<User>("/self")
  },

  refreshToken: async (): Promise<AuthResponse> => {
    const response = await apiClient.post<AuthResponse>("/refresh")
    
    if (response.access_token) {
      apiClient.setToken(response.access_token)
    }
    
    return response
  },

  forgotPassword: async (email: string): Promise<{ message: string }> => {
    return apiClient.post<{ message: string }>("/forgot-password", { email })
  },

  resetPassword: async (data: {
    access_token: string
    email: string
    password: string
    password_confirmation: string
  }): Promise<{ message: string }> => {
    return apiClient.post<{ message: string }>("/reset-password", data)
  },
}
