import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://wpzvrnrpdtoitoksriqs.supabase.co'
const supabaseAnonKey = 'sb_publishable_nhkYvsWVhHCbHyH5_8QqtQ_Z5HpBi6v'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)