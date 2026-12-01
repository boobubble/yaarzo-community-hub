# Yaarzo roadmap

- [x] Inspect CodyChat split archives and identify Phase 1 boundaries
- [x] Record migration capability ledger and missing database export
- [x] Build the Yaarzo Phase 1 responsive chat interface
- [x] Match the uploaded reference screenshots closely
- [x] Verify desktop and mobile preview
- [x] Phase 1B: re-inspect exact CodyChat integration paths
- [x] Phase 1B.1: add narrow same-origin guest login, status, logout, and real member-list routes
- [x] Phase 1B.1: preserve upstream cookies and request token in an encrypted HttpOnly server session
- [x] Phase 1B.1: add the existing-style guest form without redesigning Yaarzo
- [x] Phase 1B.1: verify real login, refresh persistence, two-session member presence, and logout
- [x] Polish the existing chatroom into the three approved premium visual themes
- [x] Add an in-app theme picker and preserve each user's selection locally
- [x] Verify all three themes on desktop and mobile without changing CodyChat behavior
- [x] Correct the premium chatroom to closely match the approved dense four-panel references
- [x] Mix reference-inspired pink, violet, cyan, green, and amber accents across all three themes
- [x] Add the related Black theme and an independent persistent light/dark switch
- [x] Verify all four themes remain readable in light and dark appearances
- [x] Polish all light appearances with crisp white surfaces, stronger contrast, and restrained prism accents
- [x] Add responsive navigation, members, and profile panel controls and drawers
- [x] Build the separate Phase 1 admin UI foundation and requested management screens
- [x] Exclude every admin route from indexing, sitemap discovery, and public navigation
- [x] Verify admin desktop/mobile behavior and preserve public Yaarzo/CodyChat flows

- [x] Remove CodyChat adapter, API routes, guest/session calls, and live roster polling without replacing the backend

## Native Yaarzo chat (Supabase + AJAX)
- [x] Audit project and propose chat architecture and schema (not applied)
- [x] User chose their own Supabase project
- [x] User removed Lovable Cloud and connected their own Supabase (eryvhdthinvdhsbmvwyj)
- [x] Inspect connected Supabase (fresh, empty) and write revised schema v2 (not applied)
- [x] User reviewed v2: revise rate limiting, helper functions, grants, DM privacy, naming, tests, Vercel target
- [x] Write schema v3 + RLS/logic tests + concurrency tests (verified on a local test database, not applied)
- [x] Confirm app settings already point at the connected project (no change needed)
- [x] User reviewed v3: fix DM delete read-only, retry authorization, guest Realtime; make all chat limits admin-configurable
- [x] Write schema v4 + tests + concurrency tests (verified on a local test database, not applied)
- [x] Admin → Chat Settings screen and server functions (live once the migration is applied and an admin signs in)
- [x] User reviewed v4: add Realtime policy preflight, transaction procedure, live admin verification
- [x] Write schema v5 + tests; preflight/rollback tests and live Admin Panel check on a disposable stack (not applied)
- [ ] Waiting on user: approve schema v5
- [ ] Apply schema, sign-in and guest sessions
- [ ] Lobby messaging with history, sending states and polling
- [ ] Presence and live Members panel
- [ ] Rooms list, join/leave, private rooms
- [ ] Direct messages, unread counts, read receipts, typing
- [ ] Replies, reactions, report, block, moderator tools
- [ ] RLS and logic tests, build
