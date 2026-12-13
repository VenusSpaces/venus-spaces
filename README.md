# Venus Spaces

Community web hub for **Venus Spaces** (`venus-spaces.online`), hosted statically on GitHub Pages with client-side Supabase authentication and profile management.

## Live Links & Channels

* **Website:** https://venus-spaces.online
* **YouTube (`@VenusSpaces`):** https://www.youtube.com/@VenusSpaces
* **Discord:** https://discord.gg/zBH95hVEsY

## Repository Structure

* `index.html` — Landing page introducing Venus Spaces with quick navigation to videos, profiles, and community hubs, plus sign-in/sign-up modal support and dark/light theme toggling.
* `videoshomepage.html` — Video hub layout showcasing channel uploads, member clips, and upcoming Venus Games integration, complete with auth state, username modal editing, and direct navigation to `profile.html`.
* `community.html` — Community hangout page featuring the early-preview notice and space cards for Venus Discord, Venus YouTube (`@VenusSpaces`), Rules & Info (`WIP`), Memes & Chaos, and planned spaces.
* `profile.html` — User profile dashboard displaying account details (handle, email, user ID, last updated date), live `@username` editing backed by Supabase, and navigation back across the site.
* `venuslogo.webp` — Brand logo asset used for Venus Spaces.

## Backend & Database (Supabase)

* **Project Reference:** `vmuaqapaaoqiotsccvab` (`https://vmuaqapaaoqiotsccvab.supabase.co`)
* **Auth:** Email/password sign-in and account creation via `@supabase/supabase-js` v2 with session persistence and auth state listeners across pages.
* **Profiles Table (`public.profiles`):**
  * Columns: `id` (linked to `auth.users`), `username`, `updated_at`
  * Configured with appropriate API role grants (`anon`, `authenticated`) and Row-Level Security (RLS) policies so users can read profiles and manage their own profile data.

## Current Status & Roadmap

* **Done:**
  * Custom domain (`venus-spaces.online`) and GitHub Pages hosting
  * Supabase authentication and `public.profiles` integration
  * `profile.html` and `videoshomepage.html` live with `@username` pills and navigation links
  * `community.html` updated with Discord and YouTube links
* **Next Up:**
  * Finalizing `index.html` polish and consistent nav/auth state across every page
  * Writing out the **Rules & Info** community page
  * Building out video upload workflows and browser-based **Venus Games**
