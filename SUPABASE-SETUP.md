# IBN HAICO POETRY — Supabase Integration

## What was added

- `js/supabase-config.js`: your Supabase project URL and anon/public key.
- `js/supabase-integration.js`: client initialization, published-poem loading, admin login guard, poem creation, media upload, favorites, comments and poem requests helpers.
- `supabase/schema.sql`: database tables, RLS policies and public media bucket.
- Existing HTML pages now load the Supabase SDK and integration scripts. Existing visual design and original assets are retained.
- `js/poems.js` now accepts remote poems and refreshes the existing poems listing.

## Setup (do these in order)

1. In Supabase, open SQL Editor and run `supabase/schema.sql`.
2. Open `js/supabase-config.js`. Replace `https://YOUR-PROJECT-REF.supabase.co` and `YOUR_SUPABASE_ANON_PUBLIC_KEY` with your real Project URL and anon/public key from Project Settings > API. Never use the `service_role` key in frontend files.
3. In Supabase > Authentication > Users, create your admin user with your email and a strong password. Confirm the user if email confirmation is enabled.
4. Copy that user's UUID, then run: `insert into public.admin_users(user_id) values ('YOUR-AUTH-USER-UUID');` in SQL Editor.
5. Upload the whole `ibn-haico-poetry` folder to your hosting/GitHub Pages. Keep folder paths unchanged.
6. Open `/admin/index.html` and sign in using the admin user you created.

## Important status

- Admin login is connected to Supabase Auth and protected pages verify membership in `admin_users`.
- Add Poem form saves to `poems`; image upload uses the `poetry-media` bucket.
- Public poems list can refresh from Supabase.
- Favorites, comments and requests helper methods are exposed through `window.IbnHaicoBackend`; existing UI controls are not all wired to those methods yet. The admin list/edit/category/author/settings screens also need their CRUD handlers connected in a next pass.
- Existing sample poems remain as local fallback if Supabase is not configured or the network is unavailable.
- Your ZIP did not contain audio assets despite references to `assets/audio/...`; add your own audio files and update their URLs before using playback.
- Some sample poem image paths referenced by the old data are not present in the ZIP.

## Exposed browser API

`IbnHaicoBackend.client`, `loadPoems()`, `savePoem(data, optionalId)`, `removePoem(id)`, `uploadFile(file, folder)`, `getFavorites()`, `saveFavorite(poemId)`, `removeFavorite(poemId)`, `submitComment(poemId, name, body)`, `submitPoemRequest(name, email, details)`, `getSession()`, `requireAdmin()`
