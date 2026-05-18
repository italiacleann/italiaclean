const SUPABASE_URL = 'https://rmdgkqdrrkuihgekmxda.supabase.co';
const ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJtZGdrcWRycmt1aWhnZWtteGRhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzgzMjQ2ODMsImV4cCI6MjA5MzkwMDY4M30.HGZcPqx4KC0g2KKmMMh-Lej_G8SEBsPwvv3E_BqicKI';
const SERVICE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJtZGdrcWRycmt1aWhnZWtteGRhIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3ODMyNDY4MywiZXhwIjoyMDkzOTAwNjgzfQ.l4oy-lFtuKeuNxL2sPaGY_Qxx-Lx7Z3caSNuefMySK4';

async function listExposedTables(key, name) {
  try {
    console.log(`\n--- Testing exposed tables using ${name} ---`);
    const res = await fetch(`${SUPABASE_URL}/rest/v1/`, {
      headers: {
        'apikey': key,
        'Authorization': `Bearer ${key}`
      }
    });
    if (!res.ok) {
      console.error(`Fetch failed for ${name}:`, res.status, res.statusText);
      return;
    }
    const schema = await res.json();
    const paths = Object.keys(schema.paths).filter(path => path !== '/');
    console.log(`Exposed paths for ${name}:`, paths);
  } catch (err) {
    console.error(`Unexpected error for ${name}:`, err);
  }
}

async function run() {
  await listExposedTables(ANON_KEY, 'ANON_KEY');
  await listExposedTables(SERVICE_KEY, 'SERVICE_KEY');
}

run();
