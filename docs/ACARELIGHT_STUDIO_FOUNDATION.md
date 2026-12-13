# ACARELIGHT STUDIO foundation

This branch adds the database foundation for accounts and license management while preserving the existing Winfotografi Editor Photo editor and AI Relight route.

## Existing project
- GitHub: https://github.com/ashrafirzani02-pixel/EditorPhotoWin
- Vercel project: winfotografi-editor-photo
- Existing editor: Next.js 15.5.29 / React 18
- Existing AI endpoint: `POST /api/ai/relight`
- Existing AI provider: Cloudflare Workers AI `@cf/black-forest-labs/flux-2-klein-4b`

## Supabase setup
1. Create a Supabase project.
2. Run `supabase/migrations/001_acarelight_accounts_licenses.sql` in the Supabase SQL Editor.
3. Add the environment variables below to Vercel for Production, Preview, and Development.
4. Redeploy after configuring the variables.

Required server environment:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY` (server only; never expose to browser)
- Existing `CLOUDFLARE_ACCOUNT_ID`
- Existing `CLOUDFLARE_API_TOKEN`

## Security notes
- License keys are stored as hashes, not plaintext.
- License and device-activation tables have RLS enabled and no direct client policies.
- License issuance, activation, revocation, and device checks must be implemented in trusted server routes using the service-role key.
- Admin authorization must be based on server-controlled claims or profile data; never trust a role sent by the browser.
- Do not commit real API keys or service-role credentials.

## Next implementation steps
1. Add Supabase SSR auth helpers and sign-in/sign-up screens.
2. Add server-only license issuance, activation, validation, renewal, and revocation endpoints.
3. Gate AI Relight and export features based on authenticated account and active license.
4. Add an admin dashboard with audit history and device management.
5. Add payment-provider webhook handling before enabling paid plan activation.

The database schema is a foundation only; it does not yet activate account or license enforcement in the UI.
