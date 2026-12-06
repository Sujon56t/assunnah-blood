# Assunnah Blood Foundation (Next.js + Supabase)

## Run
1. Keep your existing `.env.local` (copy `.env.local.example` if you do not have one). It needs:
   SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY (secret), ADMIN_PASSWORD, ADMIN_SECRET.
2. `npm install`
3. `npm run dev` then open http://localhost:3000 (restart after changing .env.local)

## Deploy
Push to GitHub, import in Vercel, add the same four environment variables.

## Notes
- The database is already set up in Supabase. `supabase/*.sql` files are for reference only.
- Free Supabase projects pause after about a week without use. If the site shows "Could not load data", open the Supabase dashboard and press Restore.
- Admin panel: /admin
