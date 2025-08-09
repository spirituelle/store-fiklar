"use client"

import { createContext, useContext, useEffect, useState, type ReactNode } from "react"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { authApi, type User } from "@/lib/api/auth"
import { apiClient } from "@/lib/api/client"

interface AuthContextType {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (email: string, password: string) => Promise<void>
  register: (name: string, email: string, password: string, passwordConfirmation: string) => Promise<void>
  logout: () => Promise<void>
  refreshToken: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | null>(null)

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider")
  }
  return context
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isInitialized, setIsInitialized] = useState(false)
  const queryClient = useQueryClient()

  // Check if user has a stored access_token on mount
  useEffect(() => {
    const access_token = typeof window !== "undefined" ? localStorage.getItem("uat") : null
    if (access_token) {
      apiClient.setToken(access_token)
    }
    setIsInitialized(true)
  }, [])

  // Fetch user profile if authenticated
  const {
    data: user,
    isLoading: isUserLoading,
    error: userError,
  } = useQuery({
    queryKey: ["auth", "profile"],
    queryFn: authApi.getProfile,
    enabled: isInitialized && !!apiClient.getToken(),
    retry: false,
    staleTime: 5 * 60 * 1000, // 5 minutes
  })

  // Clear auth data if profile fetch fails
  useEffect(() => {
    if (userError && isInitialized) {
      apiClient.clearToken()
      queryClient.removeQueries({ queryKey: ["auth"] })
    }
  }, [userError, isInitialized, queryClient])

  // Login mutation
  const loginMutation = useMutation({
    mutationFn: ({ email, password }: { email: string; password: string }) =>
      authApi.login({ email, password }),
    onSuccess: (data) => {
        console.log(data)
      queryClient.setQueryData(["auth", "profile"], data.access_token)
    //   queryClient.invalidateQueries({ queryKey: ["cart"] })
    //   queryClient.invalidateQueries({ queryKey: ["wishlist"] })
    },
  })

  // Register mutation
  const registerMutation = useMutation({
    mutationFn: ({
      name,
      email,
      password,
      passwordConfirmation,
    }: {
      name: string
      email: string
      password: string
      passwordConfirmation: string
    }) =>
      authApi.register({
        name,
        email,
        password,
        password_confirmation: passwordConfirmation,
      }),
    onSuccess: (data) => {
      queryClient.setQueryData(["auth", "profile"], data.user)
    //   queryClient.invalidateQueries({ queryKey: ["cart"] })
    //   queryClient.invalidateQueries({ queryKey: ["wishlist"] })
    },
  })

  // Logout mutation
  const logoutMutation = useMutation({
    mutationFn: authApi.logout,
    onSuccess: () => {
      queryClient.removeQueries({ queryKey: ["auth"] })
    //   queryClient.removeQueries({ queryKey: ["cart"] })
    //   queryClient.removeQueries({ queryKey: ["wishlist"] })
    },
  })

  // Refresh access_token mutation
  const refreshTokenMutation = useMutation({
    mutationFn: authApi.refreshToken,
    onSuccess: (data) => {
      queryClient.setQueryData(["auth", "profile"], data.user)
    },
  })

  const login = async (email: string, password: string) => {
    await loginMutation.mutateAsync({ email, password })
  }

  const register = async (name: string, email: string, password: string, passwordConfirmation: string) => {
    await registerMutation.mutateAsync({ name, email, password, passwordConfirmation })
  }

  const logout = async () => {
    await logoutMutation.mutateAsync()
  }

  const refreshToken = async () => {
    await refreshTokenMutation.mutateAsync()
  }

  const value: AuthContextType = {
    user: user || null,
    isAuthenticated: !!user,
    isLoading: !isInitialized || isUserLoading,
    login,
    register,
    logout,
    refreshToken,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
