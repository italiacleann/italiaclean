import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = process.env.VITE_SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://rmdgkqdrrkuihgekmxda.supabase.co';
const ANON_KEY = process.env.VITE_SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_SERVICE_ROLE_KEY;

if (!ANON_KEY || !SERVICE_KEY) {
  console.error("Error: Supabase keys are not defined in environment variables.");
  console.error("Please run this script using Node 20+ env-file flag, e.g.:");
  console.error("  node --env-file=.env checkRows.js");
  console.error("Or set VITE_SUPABASE_ANON_KEY and SUPABASE_SERVICE_ROLE_KEY environment variables.");
  process.exit(1);
}

const supabaseAnon = createClient(SUPABASE_URL, ANON_KEY);
const supabaseService = createClient(SUPABASE_URL, SERVICE_KEY);

async function check() {
  console.log('\n--- Checking rows with Service Key ---');
  const { data: dataS, error: errorS } = await supabaseService.from('blog_posts').select('id, slug, title');
  if (errorS) {
    console.error('Error with Service Key:', errorS);
  } else {
    console.log(`Success! Found ${dataS.length} rows using Service Key.`);
    console.log('Sample rows:', dataS.slice(0, 3));
  }

  console.log('\n--- Checking rows with Anon Key ---');
  const { data: dataA, error: errorA } = await supabaseAnon.from('blog_posts').select('id, slug, title');
  if (errorA) {
    console.error('Error with Anon Key:', errorA);
  } else {
    console.log(`Success! Found ${dataA.length} rows using Anon Key.`);
    console.log('Sample rows:', dataA.slice(0, 3));
  }
}

check();
