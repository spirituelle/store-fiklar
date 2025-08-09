/* eslint-disable @typescript-eslint/no-explicit-any */

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api"

class ApiClient {
  private baseURL: string
  private access_token: string | null = null

  constructor(baseURL: string) {
    this.baseURL = baseURL
    // Get access_token from localStorage or cookies in real app
    if (typeof window !== "undefined") {
      this.access_token = localStorage.getItem("uat")
    }
  }

  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<T > {
    const url = `${this.baseURL}${endpoint}`

    const config: RequestInit = {
      headers: {
        "Content-Type": "application/json",
        ...(this.access_token && { Authorization: `Bearer ${this.access_token}` }),
        ...options.headers,
      },
      ...options,
    }

    const response = await fetch(url, config)
    // console.log(response)
    // if(response.status == 404){
    //   return {message: "404", error: true}
    // }
    if (response.status === 401 && this.access_token) {
      this.clearToken()
      // Optionally redirect to login or refresh the page
      if (typeof window !== "undefined") {
        window.dispatchEvent(new CustomEvent("auth:unauthorized"))
      }
    }

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}))
      throw new Error(errorData.message || `API Error: ${response.status} ${response.statusText}`)
    }
    return response.json()
  }

  async get<T>(endpoint: string): Promise<T> {
    return this.request<T>(endpoint, { method: "GET" })
  }

  async post<T>(endpoint: string, data?: any): Promise<T> {
    return this.request<T>(endpoint, {
      method: "POST",
      body: data ? JSON.stringify(data) : undefined,
    })
  }

  async put<T>(endpoint: string, data?: any): Promise<T> {
    return this.request<T>(endpoint, {
      method: "PUT",
      body: data ? JSON.stringify(data) : undefined,
    })
  }

  async delete<T>(endpoint: string): Promise<T> {
    return this.request<T>(endpoint, { method: "DELETE" })
  }

  setToken(access_token: string) {
    this.access_token = access_token
    if (typeof window !== "undefined") {
      localStorage.setItem("uat", access_token)
    }
  }

  clearToken() {
    this.access_token = null
    if (typeof window !== "undefined") {
      localStorage.removeItem("uat")
    }
  }
   getToken(): string | null {
    return this.access_token
  }
}

export const apiClient = new ApiClient(API_BASE_URL)
