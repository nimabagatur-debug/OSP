/* OSP Field Map: database settings
   Find both values in Supabase → your OSP project → green "Connect" button
   (or Settings → API Keys). Copy-paste them; don't retype.
   Use the PUBLISHABLE key (sb_publishable_...) or the legacy "anon" key.
   NEVER put a "secret" or "service_role" key here. */
window.OSP_CONFIG = {
  url: 'PASTE_PROJECT_URL_HERE',   // e.g. 'https://abcdefghijklmn.supabase.co'
  key: 'PASTE_PUBLISHABLE_KEY_HERE' // e.g. 'sb_publishable_...'
};
