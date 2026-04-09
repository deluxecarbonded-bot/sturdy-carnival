'use client'

import { createBrowserClient } from '@supabase/ssr'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''

export const createClient = () => createBrowserClient(supabaseUrl, supabaseAnonKey)

let client: ReturnType<typeof createClient> | null = null

export const getSupabase = () => {
  if (!client) {
    client = createClient()
  }
  return client
}

export const supabase = getSupabase()

