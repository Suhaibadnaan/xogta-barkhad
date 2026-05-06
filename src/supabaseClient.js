import { createClient } from '@supabase/supabase-js';

// 1. URL-ka mashruucaaga (Project URL)
const supabaseUrl = 'https://hnkjzfamvgqvlugcbzqx.supabase.co';

// 2. Furahaaga rasmiga ah (Anon Key / Publishable Key)
// Waxaan u isticmaalay furahaagii ugu dambeeyey ee aad iisoo dirtay
const supabaseAnonKey = 'sb_publishable_LmnwQY09tiR7TFBva7EAxQ_4kmGgjfY';

// 3. Sameynta xidhiidhka (Initialize the Client)
// Waxba kama dhimna halkan, waa code-kii ugu dambeeyey ee xogta kaydinaya
export const supabase = createClient(supabaseUrl, supabaseAnonKey);