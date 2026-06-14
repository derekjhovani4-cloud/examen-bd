import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://umsqiturkjqgdrwigypz.supabase.co/rest/v1/'
const supabaseKey = 'sb_publishable_T1npBjPNfLyi3dj22ChvNA_lSiC2T1j'

export const supabase = createClient(
  supabaseUrl,
  supabaseKey
)