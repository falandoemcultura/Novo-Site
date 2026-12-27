import { createClient } from '@supabase/supabase-js';

// Chaves públicas (publishable): podem ficar no site. Só admins cadastrados em fec_admins conseguem escrever.
const URL = import.meta.env.VITE_SUPABASE_URL || 'https://gmuvojwltrulokmwneqh.supabase.co';
const KEY = import.meta.env.VITE_SUPABASE_KEY || 'sb_publishable_smcVxF1X43nfQ4uf6UziAQ_VgNCPkY1';

export const supabase = createClient(URL, KEY);
export const BUCKET = 'imagens';
