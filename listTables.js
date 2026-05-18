const SUPABASE_URL = process.env.VITE_SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://rmdgkqdrrkuihgekmxda.supabase.co';
const ANON_KEY = process.env.VITE_SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_SERVICE_ROLE_KEY;

if (!ANON_KEY || !SERVICE_KEY) {
  console.error("Error: Supabase keys are not defined in environment variables.");
  console.error("Please run this script using Node 20+ env-file flag, e.g.:");
  console.error("  node --env-file=.env listTables.js");
  console.error("Or set VITE_SUPABASE_ANON_KEY and SUPABASE_SERVICE_ROLE_KEY environment variables.");
  process.exit(1);
}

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
