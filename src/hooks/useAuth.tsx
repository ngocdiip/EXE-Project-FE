/* eslint-disable @typescript-eslint/no-unused-vars */

import { useState } from "react"

type FakeUser = {
  id: string
  email: string
  fullName?: string
} | null

type FakeSession = null

type AuthError = {
  message: string
}

export const useAuth = () => {
  const [user, setUser] = useState<FakeUser>(null)
  const [session] = useState<FakeSession>(null)
  const [loading] = useState(false)

  const signUp = async (
    email: string,
    _password: string,
    fullName?: string,
  ): Promise<{ error: AuthError | null }> => {
    console.warn("[useAuth] signUp được gọi nhưng chưa nối backend (Supabase).")

    setUser({
      id: "demo-user",
      email,
      fullName,
    })

    return { error: null }
  }

  const signIn = async (
    email: string,
    _password: string,
  ): Promise<{ error: AuthError | null }> => {
    console.warn("[useAuth] signIn được gọi nhưng chưa nối backend (Supabase).")

    setUser({
      id: "demo-user",
      email,
    })

    return { error: null }
  }

  const signOut = async (): Promise<{ error: AuthError | null }> => {
    console.warn("[useAuth] signOut được gọi nhưng chưa nối backend (Supabase).")
    setUser(null)
    return { error: null }
  }

  return {
    user,
    session,
    loading,
    signUp,
    signIn,
    signOut,
  }
}
