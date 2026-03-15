'use client'
import { useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useAuthStore } from '@/store/authStore'
import type { UserProfile } from '@/types'

export function useAuth() {
  const { user, isLoading, setUser, setLoading, clearUser } = useAuthStore()
  const supabase = createClient()

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (_, session) => {
      if (session?.user) {
        const { data: profile } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', session.user.id)
          .single()

        if (profile) {
          setUser({ ...profile, email: session.user.email! } as UserProfile)
        } else {
          setUser({ id: session.user.id, email: session.user.email!, username: session.user.email!.split('@')[0], created_at: new Date().toISOString() })
        }
      } else {
        clearUser()
      }
    })
    return () => subscription.unsubscribe()
  }, [])

  const signOut = async () => {
    await supabase.auth.signOut()
    clearUser()
  }

  return { user, isLoading, signOut, isAuthenticated: !!user }
}
