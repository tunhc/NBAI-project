import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export type TabType = 'ai4autism' | 'job4autism' | 'aquaponic' | 'alpha-schools' | 'nbai' | 'course'

export interface Lead {
  id?: string
  tab: TabType
  tag: string
  name: string
  phone: string
  email?: string
  metadata?: Record<string, unknown>
  status?: 'new' | 'contacted' | 'qualified' | 'converted' | 'lost'
  assigned_to?: string
  created_at?: string
}

export interface Post {
  id: string
  tab: TabType
  slug: string
  title: string
  excerpt: string
  content: string
  cover_emoji: string
  cover_color: string
  tags: string[]
  author: string
  published_at: string
}
