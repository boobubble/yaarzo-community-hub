<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep the Phase 1 admin console isolated under `/admin` with UI-only demo states, except Admin → Chat Settings; this prevents unverified admin actions from reaching Yaarzo or CodyChat services.
- Chat limits, durations and rules live only in the `chat_settings` / `chat_rate_limit_settings` tables and are changed through the admin-checked `chat_admin_*` database functions, called as the signed-in user from `src/lib/chat/chat-settings.functions.ts`; never hardcode or enforce them in app code, so admins can change them without a deploy.
- Guests get no Realtime access; they receive chat updates by server polling, because guests hold no token Realtime policies can verify.
- Chat migrations run as one transaction and start with a read-only preflight that refuses (never drops) any permissive `realtime.messages` policy reaching anon or an unreviewed one for authenticated, because permissive policies OR together and would silently widen access.
- Every `/admin` route must declare `noindex, nofollow` and sitemap exclusion; management screens must never enter public discovery.

- Keep the public chat UI disconnected from external chat services until a replacement is explicitly requested; the removed adapter must not be silently reintroduced.
