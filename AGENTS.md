# Project rules

- The app runs on TanStack Start (server-rendered, file routes under `src/routes/`); pages live in `src/pages/` and each route file sets its own `head()`. Why: crawlers and link previews need per-page titles, descriptions, canonical links and share tags in the served HTML.
- Canonical links and `og:url` are built with `pageHead()` in `src/lib/seo.ts` on leaf routes only, never in `__root.tsx`. Why: the router joins `links` of all matched routes without removing duplicates.
- Redirects that depend on auth state run once from an effect (`useNavigate` + a ref guard), not with `<Navigate>`. Why: a page stays mounted while its own navigation is pending, so a re-fired redirect loops or loses the `next` target.
- The edge functions `ai-keyboard`, `auth-email-hook`, `mcp` and `process-email-queue` stay on the backend. Why: their fixed URLs are called by the MCP server, the auth system and a database schedule.
