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

- Keep the Phase 1 admin console isolated under `/admin` with UI-only demo states; this prevents unverified admin actions from reaching Yaarzo or CodyChat services.
- Every `/admin` route must declare `noindex, nofollow` and sitemap exclusion; management screens must never enter public discovery.

- Keep the public chat UI disconnected from external chat services until a replacement is explicitly requested; the removed adapter must not be silently reintroduced.
