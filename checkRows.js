import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://rmdgkqdrrkuihgekmxda.supabase.co';
const ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJtZGdrcWRycmt1aWhnZWtteGRhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzgzMjQ2ODMsImV4cCI6MjA5MzkwMDY4M30.HGZcPqx4KC0g2KKmMMh-Lej_G8SEBsPwvv3E_BqicKI';
const SERVICE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJtZGdrcWRycmt1aWhnZWtteGRhIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3ODMyNDY4MywiZXhwIjoyMDkzOTAwNjgzfQ.l4oy-lFtuKeuNxL2sPaGY_Qxx-Lx7Z3caSNuefMySK4';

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
