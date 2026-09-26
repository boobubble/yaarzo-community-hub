# Yaarzo Admin Panel — Phase 1 UI Foundation

## Goal
Add a separate premium `/admin` management console without changing the public Yaarzo pages, CodyChat integration, authentication, APIs, environment variables, or database.

## Build
1. Create a reusable responsive admin shell with a collapsible desktop sidebar, mobile drawer, grouped navigation, top search, breadcrumbs, notifications, profile menu, and page headers.
2. Add the requested admin routes with unique metadata. Build complete UI screens for Dashboard, Users, Chatrooms, Moderation, Staff & Roles, Stickers & Emoji, Feature Controls, and System Health.
3. Add polished placeholder pages for every remaining sidebar destination so all admin navigation links resolve and the information architecture is complete.
4. Use reusable admin cards, status badges, filter bars, tables, action menus, empty states, dialogs, and section containers. Clearly label unavailable data as demo, not connected, no data, or Phase 2.
5. Preserve the existing Yaarzo visual identity while giving the admin area its own professional, information-dense console styling. Verify desktop, tablet, and mobile behavior.

## Technical details
- Admin pages remain frontend-only and use isolated demo constants where needed for visual previews.
- No new backend endpoints, database migrations, authentication rules, Supabase setup, or CodyChat changes.
- Admin routes will use TanStack Router files under `src/routes/admin*`; shared admin UI will live under `src/components/admin/`.
- Existing public `/` and `/chatroom` routes remain untouched except for generated route discovery.
- Every admin content route receives unique title, description, Open Graph, and Twitter metadata.

## Validation
- Confirm `/admin` and all admin navigation destinations load without dead links.
- Test sidebar collapse, mobile drawer, search/filter controls, menus, tabs, dialogs, and feature switches.
- Check desktop and mobile screenshots for overflow, overlap, contrast, and readable tables.
- Confirm `/` and `/chatroom` still render and current CodyChat guest/member behavior is unchanged.
- Confirm the preview build completes without errors.
